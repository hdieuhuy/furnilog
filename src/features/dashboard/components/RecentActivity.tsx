"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";

const activities = [
  {
    id: "1",
    action: "Xuất kho (Dự án)",
    item: "Sofa Scandi Nỉ Xanh",
    project: "Căn hộ 901 - Vincom",
    time: "2 giờ trước",
    status: "Hoàn tất",
    initial: "XK",
  },
  {
    id: "2",
    action: "Nhập kho",
    item: "Bàn ăn Oak Gỗ Sồi (Combo)",
    project: "Kho Tổng",
    time: "5 giờ trước",
    status: "Chờ QC",
    initial: "NK",
  },
  {
    id: "3",
    action: "Điều chuyển",
    item: "Giường ngủ Master",
    project: "Zone A -> Zone B",
    time: "Hôm qua",
    status: "Hoàn tất",
    initial: "DC",
  },
];

export function RecentActivity() {
  return (
    <Card className="h-full border-none shadow-sm bg-card/50 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-lg font-heading">Hoạt động gần đây</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {activities.map((activity, index) => (
          <motion.div
            key={activity.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-center"
          >
            <Avatar className="h-9 w-9 bg-primary/10 text-primary">
              <AvatarFallback className="font-semibold text-xs bg-primary/10 text-primary">
                {activity.initial}
              </AvatarFallback>
            </Avatar>
            <div className="ml-4 space-y-1 flex-1">
              <p className="text-sm font-medium leading-none">
                {activity.action} - {activity.item}
              </p>
              <p className="text-xs text-muted-foreground">
                {activity.project}
              </p>
            </div>
            <div className="flex flex-col items-end gap-1">
              <div className="text-xs text-muted-foreground">{activity.time}</div>
              <Badge
                variant={activity.status === "Hoàn tất" ? "default" : "secondary"}
                className="text-[10px] px-1.5 py-0"
              >
                {activity.status}
              </Badge>
            </div>
          </motion.div>
        ))}
      </CardContent>
    </Card>
  );
}
