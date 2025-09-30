import { createRef } from "react";
import { InputBottomSheet } from "@/screens/MessageScreen/component";
import { ReplyingMessageContent } from "@/screens/MessageScreen/component/Input/ReplView";

export const MessageInputBottomSheetRef = createRef<InputBottomSheet>()
export const ReplyingRef = createRef<ReplyingMessageContent>()
