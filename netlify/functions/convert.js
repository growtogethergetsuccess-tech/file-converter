const fetch = require("node-fetch");
const FormData = require("form-data");

exports.handler = async function(event) {
  try {
    const bodyBuffer = Buffer.from(event.body, "base64");
    const format = event.queryStringParameters?.format || "pdf/to/jpg";

    const formData = new FormData();
    formData.append("file", bodyBuffer, { filename: "file" });

    const res = await fetch(`https://v2.convertapi.com/convert/${format}?Secret=YOUR_CONVERTAPI_KEY`, {
      method: "POST",
      body: formData
    });

    const data = await res.arrayBuffer();

    return {
      statusCode: 200,
      headers: { "Content-Type": "application/octet-stream" },
      body: Buffer.from(data).toString("base64"),
      isBase64Encoded: true
    };
  } catch (err) {
    return { statusCode: 500, body: "Conversion failed: " + err.message };
  }
};
