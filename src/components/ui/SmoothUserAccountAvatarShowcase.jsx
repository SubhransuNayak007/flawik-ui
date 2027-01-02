import React from "react";
"use client";
import UserAccountAvatar from "./smooth/user-account-avatar";
import { getAvatarUrl } from "./smooth-data";
import { somePeople } from "./smooth-data/people";
import { useEffect, useState } from "react";
const [PERSON] = somePeople(1, 7);
const demoUser = {
  avatar: getAvatarUrl(PERSON.avatar),
  email: PERSON.email,
  name: PERSON.name
};
const demoOrders = [
  { date: "2024-06-01", id: "ORD100", progress: 100, status: "delivered" },
  { date: "2024-06-10", id: "ORD101", progress: 60, status: "shipped" }
];
const UserAccountAvatarDemo = () => {
  const [user, setUser] = useState(demoUser);
  const [orders] = useState(demoOrders);
  const [notification, setNotification] = useState(null);
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 3e3);
      return () => clearTimeout(timer);
    }
  }, [notification]);
  return <>
      {notification ? <div className="absolute top-4 right-4 z-50 rounded-lg border bg-background px-4 py-2 text-sm shadow-lg">
          {notification}
        </div> : null}
      <UserAccountAvatar
    onOrderView={(orderId) => setNotification(`View order: ${orderId}`)}
    onProfileSave={(updated) => {
      setUser(updated);
      setNotification(`Profile saved: ${updated.name} (${updated.email})`);
    }}
    orders={orders}
    user={user}
  />
    </>;
};
var stdin_default = UserAccountAvatarDemo;
export {
  stdin_default as default
};
