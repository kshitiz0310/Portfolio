import { T as TSS_SERVER_FUNCTION, a as createServerFn } from "./server-DdVyiVsv.mjs";
import "../_libs/seroval.mjs";
import "../_libs/react.mjs";
import { o as objectType, s as stringType } from "../_libs/zod.mjs";
import "node:async_hooks";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";
import "node:stream";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "../_libs/tanstack__react-router.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
var createServerRpc = (serverFnMeta, splitImportFn) => {
  const url = "/_serverFn/" + serverFnMeta.id;
  return Object.assign(splitImportFn, {
    url,
    serverFnMeta,
    [TSS_SERVER_FUNCTION]: true
  });
};
const sendContactEmail_createServerFn_handler = createServerRpc({
  id: "9c6bbcc38ff832edead4ab27296aff8211eb16e33754aa39f39fe680989058fa",
  name: "sendContactEmail",
  filename: "src/lib/api/contact.functions.ts"
}, (opts) => sendContactEmail.__executeServer(opts));
const sendContactEmail = createServerFn({
  method: "POST"
}).inputValidator(objectType({
  name: stringType().min(1, "Name is required"),
  email: stringType().email("Invalid email address"),
  subject: stringType().min(1, "Subject is required"),
  message: stringType().min(1, "Message is required")
})).handler(sendContactEmail_createServerFn_handler, async ({
  data
}) => {
  const {
    sendEmailInternal
  } = await import("./contact.server-Di8VBzl3.mjs");
  return sendEmailInternal(data);
});
export {
  sendContactEmail_createServerFn_handler
};
