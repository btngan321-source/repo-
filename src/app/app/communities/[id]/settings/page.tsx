"use client";

import { useState, useEffect, useRef } from "react";
import { useParams } from "next/navigation";
import { PageHeader } from "@/components/app/page-header";
import { cn } from "@/lib/utils";
import { communityData } from "@/lib/ripple-data";
import {
  Settings, Hash, Users, Shield, Bot, Activity,
  DoorOpen, BarChart3, ChevronLeft,
} from "lucide-react";
import { api } from "./shared";
import ChannelsSection from "./sections/channels-section";
import MembersSection from "./sections/members-section";
import RolesSection from "./sections/roles-section";
import AutomationSection from "./sections/automation-section";
import SettingsSection from "./sections/settings-section";
import JoinSection from "./sections/join-section";
import InsightsSection from "./sections/insights-section";

const tabs = [
  { id: "channels", label: "الغرف", icon: Hash },
  { id: "members", label: "الأعضاء", icon: Users },
  { id: "roles", label: "الرتب والصلاحيات", icon: Shield },
  { id: "automation", label: "الأتمتة", icon: Bot },
  { id: "settings", label: "الإعدادات", icon: Settings },
  { id: "join", label: "الانضمام", icon: DoorOpen },
  { id: "insights", label: "الإحصائيات", icon: BarChart3 },
];

export default function CommunitySettings() {
  const { id } = useParams<{ id: string }>();
  const [active, setActive] = useState("channels");
  const community = communityData[id as string];

  const [communityDataState, setCommunityDataState] = useState<{
    channels: { id: string; name: string; type: "text" | "voice"; group: string }[];
  } | null>(null);

  useEffect(() => {
    if (!id) return;
    api(`/api/servers/${id}`)
      .then((srv) => {
        if (srv?.channels) {
          setCommunityDataState(srv);
        }
      })
      .catch(() => {});
  }, [id]);

  if (!community) {
    return (
      <>
        <PageHeader title="الإعدادات" />
        <div className="flex-1 flex items-center justify-center text-sm text-muted-foreground">المجتمع غير موجود</div>
      </>
    );
  }

  const comm = communityDataState || community;

  return (
    <>
      <PageHeader title={`إعدادات ${community.name}`} />
      <div className="flex-1 flex flex-col min-h-0">
        <div className="border-b border-border bg-background px-6">
          <div className="flex gap-1 overflow-x-auto pb-0.5 pt-1">
            {tabs.map((t) => (
              <button key={t.id} onClick={() => setActive(t.id)}
                className={cn("flex items-center gap-1.5 px-3 h-8 rounded-lg text-xs font-medium transition-colors shrink-0",
                  active === t.id
                    ? "bg-accent text-accent-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
                )}>
                <t.icon className="size-3.5" />
                {t.label}
              </button>
            ))}
          </div>
        </div>
        <div className="flex-1 min-w-0 overflow-y-auto p-8">
          <div className="max-w-4xl mx-auto space-y-6">
            {active === "channels" && (
              <ChannelsSection community={comm as { channels: { id: string; name: string; type: "text" | "voice"; group: string }[] }} />
            )}
            {active === "members" && <MembersSection communityId={id} />}
            {active === "roles" && <RolesSection communityId={id} channels={comm.channels} />}
            {active === "automation" && <AutomationSection />}
            {active === "settings" && <SettingsSection community={community} />}
            {active === "join" && <JoinSection communityId={id} />}
            {active === "insights" && <InsightsSection communityId={id} />}
          </div>
        </div>
      </div>
    </>
  );
}
