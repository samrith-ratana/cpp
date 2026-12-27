import { createContactPostHandler } from "@/lib/contact-handler";
import { publishContactMessage } from "@/lib/contact-queue";

export const POST = createContactPostHandler(publishContactMessage);
