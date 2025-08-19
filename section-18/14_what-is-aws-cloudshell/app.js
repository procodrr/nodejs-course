const crypto = require("crypto");

// 🧩 These values come from your signed URL
const method = "GET";
const bucket = "procodrr-web-2";
const region = "us-east-1";
const host = `${bucket}.s3.${region}.amazonaws.com`;
const objectKey = "networking.webm";

// From URL query parameters
const X_Amz_Algorithm = "AWS4-HMAC-SHA256";
const X_Amz_Credential = "X_Amz_Credential";
const X_Amz_Date = "20250730T152116Z";
const X_Amz_Expires = "3600";
const X_Amz_SignedHeaders = "host";

// ⛔ Your secret key (keep it secure!)
const SECRET_ACCESS_KEY = "YOUR_SECRET_ACCESS_KEY";

// 1️⃣ Create Canonical Request
const canonicalURI = `/${objectKey}`;
const canonicalQueryString =
  "X-Amz-Algorithm=" + encodeURIComponent(X_Amz_Algorithm) + "&" +
  "X-Amz-Credential=" + encodeURIComponent(X_Amz_Credential) + "&" +
  "X-Amz-Date=" + X_Amz_Date + "&" +
  "X-Amz-Expires=" + X_Amz_Expires + "&" +
  "X-Amz-SignedHeaders=" + X_Amz_SignedHeaders;

const canonicalHeaders = `host:${host}\n`;
const signedHeaders = "host";
const payloadHash = "UNSIGNED-PAYLOAD";

const canonicalRequest = [
  method,
  canonicalURI,
  canonicalQueryString,
  canonicalHeaders,
  signedHeaders,
  payloadHash,
].join("\n");

const hashedCanonicalRequest = crypto.createHash("sha256").update(canonicalRequest).digest("hex");

// 2️⃣ Create String to Sign
const credentialScope = "20250730/us-east-1/s3/aws4_request";
const stringToSign = [
  "AWS4-HMAC-SHA256",
  X_Amz_Date,
  credentialScope,
  hashedCanonicalRequest,
].join("\n");

// 3️⃣ Derive Signing Key
function hmac(key, data) {
  return crypto.createHmac("sha256", key).update(data).digest();
}

const dateKey = hmac("AWS4" + SECRET_ACCESS_KEY, "20250730");
const regionKey = hmac(dateKey, "us-east-1");
const serviceKey = hmac(regionKey, "s3");
const signingKey = hmac(serviceKey, "aws4_request");

// 4️⃣ Create Signature
const signature = crypto.createHmac("sha256", signingKey).update(stringToSign).digest("hex");

console.log("Calculated Signature:", signature);
