export type Role = "admin" | "moderator" | "speaker" | "listener";

export type Participant = {
  id: string;
  name: string;
  role: Role;
  cameraOn: boolean;
  micOn: boolean;
  speaking: boolean;
  screenSharing: boolean;
  hidden: boolean;
  avatarHue: number;
  colSpan: number;
  rowSpan: number;
};

export const roleLabel: Record<Role, string> = {
  admin: "مدير",
  moderator: "مشرف",
  speaker: "متحدث",
  listener: "مستمع",
};

export const initialParticipants: Participant[] = [
  { id: "u1", name: "ليلى الأنصاري", role: "admin", cameraOn: true, micOn: true, speaking: false, screenSharing: true, hidden: false, avatarHue: 210, colSpan: 8, rowSpan: 4 },
  { id: "u2", name: "يوسف الحاج", role: "moderator", cameraOn: true, micOn: true, speaking: true, screenSharing: false, hidden: false, avatarHue: 30, colSpan: 4, rowSpan: 2 },
  { id: "u3", name: "مريم قاسم", role: "speaker", cameraOn: true, micOn: false, speaking: false, screenSharing: false, hidden: false, avatarHue: 320, colSpan: 4, rowSpan: 2 },
  { id: "u4", name: "أحمد الفهد", role: "speaker", cameraOn: false, micOn: true, speaking: false, screenSharing: false, hidden: false, avatarHue: 150, colSpan: 3, rowSpan: 2 },
  { id: "u5", name: "نور صبري", role: "speaker", cameraOn: false, micOn: false, speaking: false, screenSharing: false, hidden: false, avatarHue: 260, colSpan: 3, rowSpan: 2 },
  { id: "u6", name: "خالد التميمي", role: "speaker", cameraOn: true, micOn: true, speaking: false, screenSharing: false, hidden: false, avatarHue: 10, colSpan: 3, rowSpan: 2 },
  { id: "u7", name: "سلمى رياض", role: "speaker", cameraOn: false, micOn: true, speaking: false, screenSharing: false, hidden: false, avatarHue: 190, colSpan: 3, rowSpan: 2 },
];
