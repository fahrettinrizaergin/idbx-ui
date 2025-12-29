"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { X, CheckCircle, AlertCircle, Info, Bell } from "lucide-react";

export type NotificationType = "success" | "error" | "info" | "warning";

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  timestamp: Date;
  read?: boolean;
}

interface NotificationToastProps {
  notifications: Notification[];
  onDismiss: (id: string) => void;
  className?: string;
}

export function NotificationToast({
  notifications,
  onDismiss,
  className,
}: NotificationToastProps) {
  const unread = notifications.filter((n) => !n.read).slice(0, 3);

  if (unread.length === 0) return null;

  return (
    <div
      className={cn(
        "fixed bottom-16 right-4 z-50 space-y-2 max-w-sm",
        className
      )}
    >
      {unread.map((notification) => (
        <Card
          key={notification.id}
          className={cn(
            "animate-in slide-in-from-right-5 duration-300",
            "border-l-4",
            notification.type === "success" && "border-l-buy",
            notification.type === "error" && "border-l-sell",
            notification.type === "warning" && "border-l-stale",
            notification.type === "info" && "border-l-primary"
          )}
        >
          <CardContent className="p-3 flex items-start gap-3">
            <div
              className={cn(
                "p-1.5 rounded-full",
                notification.type === "success" && "bg-buy/10 text-buy",
                notification.type === "error" && "bg-sell/10 text-sell",
                notification.type === "warning" && "bg-stale/10 text-stale",
                notification.type === "info" && "bg-primary/10 text-primary"
              )}
            >
              {notification.type === "success" && (
                <CheckCircle className="h-4 w-4" />
              )}
              {notification.type === "error" && (
                <AlertCircle className="h-4 w-4" />
              )}
              {notification.type === "warning" && (
                <AlertCircle className="h-4 w-4" />
              )}
              {notification.type === "info" && <Info className="h-4 w-4" />}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold">{notification.title}</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {notification.message}
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={() => onDismiss(notification.id)}
              className="h-6 w-6 text-muted-foreground hover:text-foreground"
            >
              <X className="h-3.5 w-3.5" />
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

// Hook for managing notifications
export function useNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const addNotification = (
    notification: Omit<Notification, "id" | "timestamp">
  ) => {
    const newNotification: Notification = {
      ...notification,
      id: Math.random().toString(36).slice(2),
      timestamp: new Date(),
    };
    setNotifications((prev) => [newNotification, ...prev]);

    // Auto-dismiss after 5 seconds
    setTimeout(() => {
      dismissNotification(newNotification.id);
    }, 5000);
  };

  const dismissNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  return { notifications, addNotification, dismissNotification };
}
