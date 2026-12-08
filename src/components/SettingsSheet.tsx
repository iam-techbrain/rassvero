import { Bell, Globe, Package, RotateCcw, Settings, User } from "lucide-react";
import { toast } from "sonner";
import { useStore } from "@/context/StoreContext";
import { CurrencyCode } from "@/types/store";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";

export function SettingsSheet() {
  const {
    isSettingsOpen,
    setSettingsOpen,
    settings,
    updateSettings,
    orders,
    formatPrice,
    resetAllData,
  } = useStore();

  return (
    <Sheet open={isSettingsOpen} onOpenChange={setSettingsOpen}>
      <SheetContent side="right" className="p-0 flex flex-col">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            <span>Patron Settings</span>
          </SheetTitle>
          <SheetDescription>
            Manage currency, VIP pass auto-apply, shipping profile, and order history.
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          <Tabs defaultValue="preferences">
            <TabsList className="w-full grid grid-cols-3">
              <TabsTrigger value="preferences">Preferences</TabsTrigger>
              <TabsTrigger value="profile">Profile</TabsTrigger>
              <TabsTrigger value="orders">Orders ({orders.length})</TabsTrigger>
            </TabsList>

            {/* PREFERENCES TAB */}
            <TabsContent value="preferences" className="space-y-5 mt-5">
              <div className="rounded-2xl border border-[rgba(17,19,23,0.1)] p-4 bg-[#FBFBFC] space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-[#111317]">
                  <Globe className="h-4 w-4" />
                  <span>Display Currency</span>
                </div>
                <Select
                  value={settings.currency}
                  onValueChange={(v) => {
                    updateSettings({ currency: v as CurrencyCode });
                    toast.success(`Currency switched to ${v}`);
                  }}
                >
                  <SelectTrigger className="h-10 text-xs font-semibold">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="INR">INR (₹) — Indian Rupee</SelectItem>
                    <SelectItem value="USD">USD ($) — US Dollar</SelectItem>
                    <SelectItem value="EUR">EUR (€) — Euro</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="rounded-2xl border border-[rgba(17,19,23,0.1)] p-4 bg-[#FBFBFC] space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-[#111317]">
                  <Bell className="h-4 w-4" />
                  <span>VIP & Notification Controls</span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-[#111317]">
                      Auto-Apply NEWYEAR2027
                    </p>
                    <p className="text-[11px] text-[#555B68]">
                      Automatically apply 25% VIP discount in bag
                    </p>
                  </div>
                  <Switch
                    checked={settings.autoApplyVipCode}
                    onCheckedChange={(checked) =>
                      updateSettings({ autoApplyVipCode: checked })
                    }
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-[#111317]">
                      Drop 001 Launch Alerts
                    </p>
                    <p className="text-[11px] text-[#555B68]">
                      1-hour early access notifications
                    </p>
                  </div>
                  <Switch
                    checked={settings.notifications.dropAlerts}
                    onCheckedChange={(checked) =>
                      updateSettings({
                        notifications: { ...settings.notifications, dropAlerts: checked },
                      })
                    }
                  />
                </div>

                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-[#111317]">
                      Order & Dispatch Updates
                    </p>
                    <p className="text-[11px] text-[#555B68]">
                      Tamper-proof courier tracking alerts
                    </p>
                  </div>
                  <Switch
                    checked={settings.notifications.orderUpdates}
                    onCheckedChange={(checked) =>
                      updateSettings({
                        notifications: { ...settings.notifications, orderUpdates: checked },
                      })
                    }
                  />
                </div>
              </div>

              <Button
                variant="outline"
                className="w-full text-xs text-[#555B68]"
                onClick={resetAllData}
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset Bag, Wishlist & Preferences</span>
              </Button>
            </TabsContent>

            {/* PROFILE & ADDRESS TAB */}
            <TabsContent value="profile" className="space-y-4 mt-5">
              <div className="flex items-center justify-between rounded-2xl bg-[#111317] text-white p-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-white/15 flex items-center justify-center">
                    <User className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-serif text-sm font-semibold">
                      {settings.memberName}
                    </p>
                    <p className="text-[11px] text-white/70">{settings.memberEmail}</p>
                  </div>
                </div>
                <Badge className="bg-white text-[#111317] text-[10px]">
                  {settings.memberTier}
                </Badge>
              </div>

              <div className="space-y-2.5">
                <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#555B68]">
                  Default Shipping Address
                </div>
                <Input
                  value={settings.defaultAddress.fullName}
                  onChange={(e) =>
                    updateSettings({
                      defaultAddress: {
                        ...settings.defaultAddress,
                        fullName: e.target.value,
                      },
                    })
                  }
                  placeholder="Full Name"
                  className="h-10 text-xs"
                />
                <Input
                  value={settings.defaultAddress.phone}
                  onChange={(e) =>
                    updateSettings({
                      defaultAddress: {
                        ...settings.defaultAddress,
                        phone: e.target.value,
                      },
                    })
                  }
                  placeholder="Phone"
                  className="h-10 text-xs"
                />
                <Input
                  value={settings.defaultAddress.street}
                  onChange={(e) =>
                    updateSettings({
                      defaultAddress: {
                        ...settings.defaultAddress,
                        street: e.target.value,
                      },
                    })
                  }
                  placeholder="Street Address"
                  className="h-10 text-xs"
                />
                <div className="grid grid-cols-2 gap-2">
                  <Input
                    value={settings.defaultAddress.city}
                    onChange={(e) =>
                      updateSettings({
                        defaultAddress: {
                          ...settings.defaultAddress,
                          city: e.target.value,
                        },
                      })
                    }
                    placeholder="City"
                    className="h-10 text-xs"
                  />
                  <Input
                    value={settings.defaultAddress.postalCode}
                    onChange={(e) =>
                      updateSettings({
                        defaultAddress: {
                          ...settings.defaultAddress,
                          postalCode: e.target.value,
                        },
                      })
                    }
                    placeholder="Postal Code"
                    className="h-10 text-xs"
                  />
                </div>
                <Button
                  className="w-full h-10 text-xs uppercase tracking-[0.1em]"
                  onClick={() => toast.success("Patron profile saved")}
                >
                  Save Profile
                </Button>
              </div>
            </TabsContent>

            {/* ORDERS TAB */}
            <TabsContent value="orders" className="space-y-3 mt-5">
              {orders.length === 0 ? (
                <div className="text-center py-12 border border-dashed border-[rgba(17,19,23,0.16)] rounded-2xl">
                  <Package className="h-8 w-8 text-[#8E95A5] mx-auto mb-2" />
                  <p className="text-sm font-semibold text-[#111317]">No Orders Yet</p>
                  <p className="text-xs text-[#555B68] mt-1">
                    Completed checkouts will appear here.
                  </p>
                </div>
              ) : (
                orders.map((order) => (
                  <div
                    key={order.id}
                    className="rounded-2xl border border-[rgba(17,19,23,0.12)] bg-[#FBFBFC] p-4 space-y-2 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono font-bold text-[#111317]">
                        {order.id}
                      </span>
                      <Badge variant="ice">{order.paymentMethod}</Badge>
                    </div>
                    <p className="text-[11px] text-[#555B68]">
                      {order.items.length} piece(s) •{" "}
                      {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                    <div className="flex justify-between pt-2 border-t border-[rgba(17,19,23,0.08)] font-semibold text-[#111317]">
                      <span>Total</span>
                      <span className="font-mono">{formatPrice(order.totalINR)}</span>
                    </div>
                  </div>
                ))
              )}
            </TabsContent>
          </Tabs>
        </div>
      </SheetContent>
    </Sheet>
  );
}
