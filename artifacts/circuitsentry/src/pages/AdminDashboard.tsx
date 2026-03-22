import { useEffect } from "react";
import { useLocation } from "wouter";
import { format } from "date-fns";
import { useGetAdminMessages, useDeleteMessage } from "@workspace/api-client-react";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { LogOut, Trash2, Database, MessageSquare, Calculator } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { getGetAdminMessagesQueryKey } from "@workspace/api-client-react";

export default function AdminDashboard() {
  const [, setLocation] = useLocation();
  const { token, logout, isAuthenticated, isLoaded } = useAuth();
  const queryClient = useQueryClient();

  useEffect(() => {
    if (isLoaded && !isAuthenticated) {
      setLocation("/admin/login");
    }
  }, [isLoaded, isAuthenticated, setLocation]);

  // Use the generated query hook safely
  const { data: messages = [], isLoading, error } = useGetAdminMessages(
    { token: token || "" },
    { query: { enabled: !!token } }
  );

  const { mutate: deleteMsg } = useDeleteMessage();

  const handleDelete = (id: number) => {
    if (!token || !confirm("Delete this record permanently?")) return;
    deleteMsg(
      { id, params: { token } },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getGetAdminMessagesQueryKey({ token }) });
        }
      }
    );
  };

  const handleLogout = () => {
    logout();
    setLocation("/admin/login");
  };

  if (!isLoaded || !isAuthenticated) return null;

  return (
    <div className="min-h-screen bg-background pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-display font-bold text-white flex items-center gap-3">
              <Database className="w-8 h-8 text-primary" />
              Database Records
            </h1>
            <p className="text-muted-foreground mt-2">Manage client inquiries and cost calculator quotes</p>
          </div>
          <Button variant="outline" onClick={handleLogout} className="border-border hover:bg-destructive/10 hover:text-destructive hover:border-destructive/50">
            <LogOut className="w-4 h-4 mr-2" />
            Logout Securely
          </Button>
        </div>

        {/* Content */}
        <div className="glass-panel rounded-2xl border border-border/50 overflow-hidden">
          {isLoading ? (
            <div className="p-20 text-center text-muted-foreground flex flex-col items-center">
              <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4" />
              Loading database records...
            </div>
          ) : error ? (
            <div className="p-20 text-center text-destructive">
              Failed to load records. Ensure token is valid.
            </div>
          ) : messages.length === 0 ? (
            <div className="p-20 text-center text-muted-foreground flex flex-col items-center">
              <Database className="w-12 h-12 mb-4 opacity-20" />
              No records found in the database.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead className="bg-card/50 text-muted-foreground font-medium border-b border-border/50">
                  <tr>
                    <th className="px-6 py-4">Type / Date</th>
                    <th className="px-6 py-4">Client Info</th>
                    <th className="px-6 py-4">Service & Price</th>
                    <th className="px-6 py-4 min-w-[300px]">Message Details</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/30">
                  {messages.map((msg) => (
                    <tr key={msg.id} className="hover:bg-secondary/20 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 mb-1">
                          {msg.messageType === 'quote' ? (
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
                          {msg.createdAt ? format(new Date(msg.createdAt), 'MMM d, yyyy HH:mm') : 'N/A'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <p className="font-bold text-white mb-1">{msg.name}</p>
                        <p className="text-muted-foreground">{msg.phone || 'No phone'}</p>
                        <p className="text-muted-foreground">{msg.email}</p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="font-medium text-white mb-1">{msg.service || 'General Inquiry'}</p>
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
                          variant="ghost" 
                          size="icon" 
                          onClick={() => handleDelete(msg.id)}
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
      </div>
    </div>
  );
}
