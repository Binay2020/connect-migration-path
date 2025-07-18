import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Send, 
  Paperclip, 
  Search, 
  MessageCircle,
  Clock,
  CheckCheck,
  Phone,
  Video
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Message {
  id: number;
  sender: string;
  senderType: 'immigrant' | 'agency';
  content: string;
  timestamp: string;
  isRead: boolean;
  caseId?: number;
}

interface Conversation {
  id: number;
  participant: string;
  participantType: 'immigrant' | 'agency';
  caseTitle: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  status: 'active' | 'pending' | 'closed';
  avatar: string;
}

const Messages = () => {
  const { toast } = useToast();
  const [selectedConversation, setSelectedConversation] = useState<number | null>(1);
  const [messageText, setMessageText] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  
  // Get current user type from localStorage
  const userType = localStorage.getItem('userType') as 'immigrant' | 'agency';

  const conversations: Conversation[] = [
    {
      id: 1,
      participant: userType === 'immigrant' ? "Sarah Wilson" : "Maria Santos",
      participantType: userType === 'immigrant' ? 'agency' : 'immigrant',
      caseTitle: "Student Visa Application",
      lastMessage: "I've reviewed your documents. Everything looks good!",
      lastMessageTime: "2 hours ago",
      unreadCount: 2,
      status: 'active',
      avatar: "/placeholder-avatar.jpg"
    },
    {
      id: 2,
      participant: userType === 'immigrant' ? "Michael Chen" : "Ahmed Hassan",
      participantType: userType === 'immigrant' ? 'agency' : 'immigrant',
      caseTitle: "Work Permit Extension",
      lastMessage: "Could you please provide additional employment letter?",
      lastMessageTime: "1 day ago",
      unreadCount: 0,
      status: 'pending',
      avatar: "/placeholder-avatar.jpg"
    },
    {
      id: 3,
      participant: userType === 'immigrant' ? "Emma Rodriguez" : "John Smith",
      participantType: userType === 'immigrant' ? 'agency' : 'immigrant',
      caseTitle: "Family Reunification",
      lastMessage: "Thank you for your help! The application was approved.",
      lastMessageTime: "1 week ago",
      unreadCount: 0,
      status: 'closed',
      avatar: "/placeholder-avatar.jpg"
    }
  ];

  const messages: Message[] = [
    {
      id: 1,
      sender: userType === 'immigrant' ? "Sarah Wilson" : "Maria Santos",
      senderType: userType === 'immigrant' ? 'agency' : 'immigrant',
      content: "Hello! I've received your student visa application. Let me review your documents.",
      timestamp: "Yesterday, 2:30 PM",
      isRead: true,
      caseId: 1
    },
    {
      id: 2,
      sender: userType === 'immigrant' ? "You" : "You",
      senderType: userType,
      content: "Thank you! I've submitted all the required documents. Please let me know if anything is missing.",
      timestamp: "Yesterday, 3:15 PM",
      isRead: true,
      caseId: 1
    },
    {
      id: 3,
      sender: userType === 'immigrant' ? "Sarah Wilson" : "Maria Santos",
      senderType: userType === 'immigrant' ? 'agency' : 'immigrant',
      content: "I've reviewed your documents. Everything looks good! I'll submit your application to the immigration office today.",
      timestamp: "2 hours ago",
      isRead: false,
      caseId: 1
    },
    {
      id: 4,
      sender: userType === 'immigrant' ? "Sarah Wilson" : "Maria Santos",
      senderType: userType === 'immigrant' ? 'agency' : 'immigrant',
      content: "You should receive a confirmation email within 24 hours.",
      timestamp: "2 hours ago",
      isRead: false,
      caseId: 1
    }
  ];

  const selectedConversationData = conversations.find(c => c.id === selectedConversation);
  const conversationMessages = messages.filter(m => m.caseId === selectedConversation);

  const filteredConversations = conversations.filter(conv =>
    conv.participant.toLowerCase().includes(searchTerm.toLowerCase()) ||
    conv.caseTitle.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSendMessage = () => {
    if (!messageText.trim()) return;

    toast({
      title: "Message sent!",
      description: "Your message has been delivered.",
    });

    setMessageText("");
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-success text-success-foreground';
      case 'pending': return 'bg-warning text-warning-foreground';
      case 'closed': return 'bg-muted text-muted-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="h-[800px] flex bg-card rounded-lg border border-border overflow-hidden">
      {/* Conversations List */}
      <div className="w-1/3 border-r border-border flex flex-col">
        <div className="p-4 border-b border-border">
          <h2 className="text-lg font-semibold mb-4">Messages</h2>
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search conversations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <ScrollArea className="flex-1">
          <div className="p-2">
            {filteredConversations.map((conversation) => (
              <div
                key={conversation.id}
                onClick={() => setSelectedConversation(conversation.id)}
                className={`p-3 rounded-lg cursor-pointer transition-all hover:bg-accent/50 ${
                  selectedConversation === conversation.id ? 'bg-accent' : ''
                }`}
              >
                <div className="flex items-start gap-3">
                  <Avatar className="w-10 h-10">
                    <AvatarImage src={conversation.avatar} />
                    <AvatarFallback>
                      {conversation.participant.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-medium text-sm truncate">
                        {conversation.participant}
                      </h3>
                      <div className="flex items-center gap-2">
                        <Badge className={`text-xs ${getStatusColor(conversation.status)}`}>
                          {conversation.status}
                        </Badge>
                        {conversation.unreadCount > 0 && (
                          <Badge variant="destructive" className="text-xs min-w-5 h-5 flex items-center justify-center">
                            {conversation.unreadCount}
                          </Badge>
                        )}
                      </div>
                    </div>
                    
                    <p className="text-xs text-muted-foreground mb-1 truncate">
                      {conversation.caseTitle}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-muted-foreground truncate">
                        {conversation.lastMessage}
                      </p>
                      <span className="text-xs text-muted-foreground">
                        {conversation.lastMessageTime}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Message View */}
      <div className="flex-1 flex flex-col">
        {selectedConversationData ? (
          <>
            {/* Chat Header */}
            <div className="p-4 border-b border-border bg-card">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src={selectedConversationData.avatar} />
                    <AvatarFallback>
                      {selectedConversationData.participant.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold">{selectedConversationData.participant}</h3>
                    <p className="text-sm text-muted-foreground">
                      {selectedConversationData.caseTitle}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Badge className={getStatusColor(selectedConversationData.status)}>
                    {selectedConversationData.status}
                  </Badge>
                  <Button variant="ghost" size="icon">
                    <Phone className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <Video className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Messages */}
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {conversationMessages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.senderType === userType ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[70%] p-3 rounded-lg ${
                        message.senderType === userType
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-accent text-accent-foreground'
                      }`}
                    >
                      <p className="text-sm">{message.content}</p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs opacity-70">{message.timestamp}</span>
                        {message.senderType === userType && (
                          <CheckCheck className={`h-3 w-3 ${message.isRead ? 'text-green-400' : 'opacity-50'}`} />
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            {/* Message Input */}
            <div className="p-4 border-t border-border">
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon">
                  <Paperclip className="h-4 w-4" />
                </Button>
                <Input
                  placeholder="Type a message..."
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  className="flex-1"
                />
                <Button onClick={handleSendMessage} disabled={!messageText.trim()}>
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <MessageCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Select a conversation</h3>
              <p className="text-muted-foreground">Choose a conversation to start messaging</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Messages;