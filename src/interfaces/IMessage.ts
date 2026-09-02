import { MessageType } from '../enums/message-type.enum';
export interface IMessage {
  id: number;
  text: string;
  type: MessageType;
}
