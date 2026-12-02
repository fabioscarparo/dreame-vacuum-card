// Redaction of personal data in anything the card exports (debug info):
// tokens in URLs, IP and MAC addresses and emails anywhere in strings, and the
// whole value of keys such as serial numbers, SSIDs or passwords.

const IP = /\b(?:\d{1,3}\.){3}\d{1,3}\b/g;
const MAC = /\b(?:[0-9a-f]{2}[:-]){5}[0-9a-f]{2}\b/gi;
const EMAIL = /[\w.+-]+@[\w-]+\.[\w.-]+/g;
const TOKEN = /([?&](?:token|access_token|authSig)=)[^&"\s]+/g;
const SECRET_KEY = /^(serial(_number)?|sn|mac(_address)?|token|access_token|did|uid|ip(_address)?|ssid|bssid|password|api_key|host|username|email|cloud_.*|account.*)$/i;

/** Copy of a value with personal data replaced: strings by pattern, object values by key. */
export function redact(value: unknown): unknown {
  if (typeof value === "string") {
    return value.replace(TOKEN, "$1REDACTED").replace(EMAIL, "x@x").replace(IP, "x.x.x.x").replace(MAC, "xx:xx:xx:xx:xx:xx");
  }
  if (Array.isArray(value)) return value.map(redact);
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, SECRET_KEY.test(k) ? "REDACTED" : redact(v)]));
  }
  return value;
}
