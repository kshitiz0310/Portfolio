import { T as TSS_SERVER_FUNCTION, a as createServerFn } from "./server--Xsu7aLZ.js";
import { z } from "zod";
import "node:async_hooks";
import "h3-v2";
import "@tanstack/router-core";
import "seroval";
import "@tanstack/history";
import "@tanstack/router-core/ssr/client";
import "@tanstack/router-core/ssr/server";
import "react";
import "@tanstack/react-router";
import "react/jsx-runtime";
import "@tanstack/react-router/ssr/server";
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
}).inputValidator(z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  subject: z.string().min(1, "Subject is required"),
  message: z.string().min(1, "Message is required")
})).handler(sendContactEmail_createServerFn_handler, async ({
  data
}) => {
  const {
    sendEmailInternal
  } = await import("./contact.server-Di8VBzl3.js");
  return sendEmailInternal(data);
});
export {
  sendContactEmail_createServerFn_handler
};
