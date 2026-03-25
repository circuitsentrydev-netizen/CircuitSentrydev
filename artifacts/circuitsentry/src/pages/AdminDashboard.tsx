import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { format } from "date-fns";
import {
  useGetAdminMessages, useDeleteMessage,
  useGetAdminPayments, useUpdatePaymentStatus, useDeletePayment,
} from "@workspace/api-client-react";
import {
  getGetAdminMessagesQueryKey,
  getGetAdminPaymentsQueryKey,
} from "@workspace/api-client-react";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { LogOut, Trash2, Database, MessageSquare, Calculator, CreditCard, CheckCircle2, XCircle, Clock } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";

type Tab = "messages" | "payments";

export default function AdminDashboard() {
  const [, setLocation] = useLocation();
  const { token, logout, isAuthenticated, isLoaded } = useAuth();
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState<Tab>("messages");

  useEffect(() => {
    if (isLoaded && !isAuthenticated) {
      setLocation("/admin/login");
    }
  }, [isLoaded, isAuthenticated, setLocation]);

  const { data: messages = [], isLoading: loadingMsgs, error: msgError } = useGetAdminMessages(
    { token: token || "" },
    { query: { enabled: !!token } }
  );

  const { data: payments = [], isLoading: loadingPayments, error: payError } = useGetAdminPayments(
    { token: token || "" },
    { query: { enabled: !!token } }
  );

  const { mutate: deleteMsg } = useDeleteMessage();
  const { mutate: deletePayment } = useDeletePayment();
  const { mutate: updateStatus } = useUpdatePaymentStatus();

  const handleDeleteMsg = (id: number) => {
    if (!token || !confirm("Delete this message permanently?")) return;
    deleteMsg(
      { id, params: { token } },
      { onSuccess: () => queryClient.invalidateQueries({ queryKey: getGetAdminMessagesQueryKey({ token }) }) }
    );
  };

  const handleDeletePayment = (id: number) => {
    if (!token || !confirm("Delete this payment record permanently?")) return;
    deletePayment(
      { id, params: { token } },
      { onSuccess: () => queryClient.invalidateQueries({ queryKey: getGetAdminPaymentsQueryKey({ token }) }) }
    );
  };

  const handleStatusChange = (id: number, status: "confirmed" | "rejected" | "pending") => {
    if (!token) return;
    updateStatus(
      { id, params: { token }, data: { status } },
      { onSuccess: () => queryClient.invalidateQueries({ queryKey: getGetAdminPaymentsQueryKey({ token }) }) }
    );
  };

  const handleLogout = () => {
    logout();
    setLocation("/admin/login");
  };

  if (!isLoaded || !isAuthenticated) return null;

  const pendingPayments = payments.filter(p => p.status === "pending").length;

  return (
    <div className="min-h-screen bg-background pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-display font-bold text-white flex items-center gap-3">
              <Database className="w-8 h-8 text-primary" />
              Admin Portal
            </h1>
            <p className="text-muted-foreground mt-1">Manage client messages and payment confirmations</p>
          </div>
          <Button variant="outline" onClick={handleLogout} className="border-border hover:bg-destructive/10 hover:text-destructive hover:border-destructive/50">
            <LogOut className="w-4 h-4 mr-2" />
            Logout Securely
          </Button>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setActiveTab("messages")}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all border ${activeTab === "messages" ? "bg-primary/10 border-primary/40 text-primary" : "border-border/50 text-muted-foreground hover:text-foreground"}`}
          >
            <MessageSquare className="w-4 h-4" />
            Messages
            <span className="ml-1 px-1.5 py-0.5 rounded-full text-xs bg-background/60 border border-border/50">{messages.length}</span>
          </button>
          <button
            onClick={() => setActiveTab("payments")}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all border relative ${activeTab === "payments" ? "bg-primary/10 border-primary/40 text-primary" : "border-border/50 text-muted-foreground hover:text-foreground"}`}
          >
            <CreditCard className="w-4 h-4" />
            Payments
            <span className="ml-1 px-1.5 py-0.5 rounded-full text-xs bg-background/60 border border-border/50">{payments.length}</span>
            {pendingPayments > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-yellow-500 text-black text-[10px] font-bold rounded-full flex items-center justify-center">
                {pendingPayments}
              </span>
            )}
          </button>
        </div>

        {/* Messages Tab */}
        {activeTab === "messages" && (
          <div className="glass-panel rounded-2xl border border-border/50 overflow-hidden">
            {loadingMsgs ? (
              <div className="p-20 text-center text-muted-foreground flex flex-col items-center">
                <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4" />
                Loading messages...
              </div>
            ) : msgError ? (
              <div className="p-20 text-center text-destructive">Failed to load messages.</div>
            ) : messages.length === 0 ? (
              <div className="p-20 text-center text-muted-foreground flex flex-col items-center">
                <MessageSquare className="w-12 h-12 mb-4 opacity-20" />
                No messages yet.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-card/50 text-muted-foreground font-medium border-b border-border/50">
                    <tr>
                      <th className="px-6 py-4">Type / Date</th>
                      <th className="px-6 py-4">Client Info</th>
                      <th className="px-6 py-4">Service & Price</th>
                      <th className="px-6 py-4 min-w-[300px]">Message</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/30">
                    {messages.map((msg) => (
                      <tr key={msg.id} className="hover:bg-secondary/20 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2 mb-1">
                            {msg.messageType === "quote" ? (
                              <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded bg-[#2563EB]/20 text-[#2563EB] text-xs font-bold uppercase tracking-wider">
                                <Calculator className="w-3 h-3" /> Quote
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded bg-accent/20 text-accent text-xs font-bold uppercase tracking-wider">
                                <MessageSquare className="w-3 h-3" /> Contact
                              </span>
                            )}
                          </div>
                          <span className="text-muted-foreground text-xs">
                            {msg.createdAt ? format(new Date(msg.createdAt), "MMM d, yyyy HH:mm") : "N/A"}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <p className="font-bold text-white mb-1">{msg.name}</p>
                          <p className="text-muted-foreground">{msg.phone || "No phone"}</p>
                          <p className="text-muted-foreground">{msg.email}</p>
                        </td>
                        <td className="px-6 py-4">
                          <p className="font-medium text-white mb-1">{msg.service || "General Inquiry"}</p>
                          {msg.estimatedPrice && (
                            <p className="text-primary font-bold text-xs bg-primary/10 inline-block px-2 py-1 rounded">
                              {msg.estimatedPrice}
                            </p>
                          )}
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-muted-foreground whitespace-normal break-words max-w-sm leading-relaxed">
                            {msg.message}
                          </p>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <Button
                            variant="ghost" size="icon"
                            onClick={() => handleDeleteMsg(msg.id)}
                            className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                          >
                            <Trash2 className="w-5 h-5" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Payments Tab */}
        {activeTab === "payments" && (
          <div className="glass-panel rounded-2xl border border-border/50 overflow-hidden">
            {loadingPayments ? (
              <div className="p-20 text-center text-muted-foreground flex flex-col items-center">
                <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4" />
                Loading payments...
              </div>
            ) : payError ? (
              <div className="p-20 text-center text-destructive">Failed to load payment records.</div>
            ) : payments.length === 0 ? (
              <div className="p-20 text-center text-muted-foreground flex flex-col items-center">
                <CreditCard className="w-12 h-12 mb-4 opacity-20" />
                No payment records yet.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-card/50 text-muted-foreground font-medium border-b border-border/50">
                    <tr>
                      <th className="px-6 py-4">Status / Date</th>
                      <th className="px-6 py-4">Client Info</th>
                      <th className="px-6 py-4">Amount & Service</th>
                      <th className="px-6 py-4">Method & Reference</th>
                      <th className="px-6 py-4 min-w-[200px]">Proof</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/30">
                    {payments.map((pay) => (
                      <tr key={pay.id} className="hover:bg-secondary/20 transition-colors">
                        <td className="px-6 py-4">
                          <div className="mb-1">
                            {pay.status === "confirmed" ? (
                              <span className="inline-flex items-center gap-1 px-2 py-1 rounded bg-green-500/20 text-green-400 text-xs font-bold uppercase">
                                <CheckCircle2 className="w-3 h-3" /> Confirmed
                              </span>
                            ) : pay.status === "rejected" ? (
                              <span className="inline-flex items-center gap-1 px-2 py-1 rounded bg-red-500/20 text-red-400 text-xs font-bold uppercase">
                                <XCircle className="w-3 h-3" /> Rejected
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 px-2 py-1 rounded bg-yellow-500/20 text-yellow-400 text-xs font-bold uppercase">
                                <Clock className="w-3 h-3" /> Pending
                              </span>
                            )}
                          </div>
                          <span className="text-muted-foreground text-xs">
                            {format(new Date(pay.createdAt), "MMM d, yyyy HH:mm")}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <p className="font-bold text-white mb-1">{pay.clientName}</p>
                          <p className="text-muted-foreground">{pay.phone || "No phone"}</p>
                          <p className="text-muted-foreground">{pay.email}</p>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-green-400 font-bold text-base mb-1">{pay.amount}</p>
                          <p className="text-muted-foreground text-sm">{pay.service}</p>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-white font-medium capitalize mb-1">{pay.paymentMethod?.replace(/([a-z])([A-Z])/g, "$1 $2")}</p>
                          <p className="text-muted-foreground text-xs font-mono">{pay.reference}</p>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-muted-foreground whitespace-normal break-words max-w-xs text-xs leading-relaxed">
                            {pay.proofDescription || <span className="italic opacity-50">No proof submitted</span>}
                          </p>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-end gap-1">
                            {pay.status !== "confirmed" && (
                              <Button
                                size="sm" variant="ghost"
                                onClick={() => handleStatusChange(pay.id, "confirmed")}
                                className="text-green-400 hover:bg-green-500/10 text-xs px-2"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> Confirm
                              </Button>
                            )}
                            {pay.status !== "rejected" && (
                              <Button
                                size="sm" variant="ghost"
                                onClick={() => handleStatusChange(pay.id, "rejected")}
                                className="text-red-400 hover:bg-red-500/10 text-xs px-2"
                              >
                                <XCircle className="w-3.5 h-3.5 mr-1" /> Reject
                              </Button>
                            )}
                            <Button
                              variant="ghost" size="icon"
                              onClick={() => handleDeletePayment(pay.id)}
                              className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
