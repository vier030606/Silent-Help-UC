import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Button } from './ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from './ui/card';
import { Input } from './ui/input';
import { MessageCircle, X } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';

interface Message {
    id: number;
    body: string;
    user_id: number;
    user?: { id: number; name: string };
    created_at: string;
}

interface OfferChatModalProps {
    offerId: number;
    currentUser: { id: number; name: string };
    triggerText?: string;
}

export function OfferChatModal({ offerId, currentUser, triggerText = "Chat" }: OfferChatModalProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [conversation, setConversation] = useState<any>(null);
    const [messages, setMessages] = useState<Message[]>([]);
    const [newMessage, setNewMessage] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (isOpen && !conversation) {
            fetchConversation();
        }
    }, [isOpen]);

    useEffect(() => {
        if (conversation && (window as any).Echo) {
            const channel = (window as any).Echo.private(`chat.${conversation.id}`)
                .listen('MessageSent', (e: any) => {
                    setMessages(prev => [...prev, e.message]);
                });
            
            return () => {
                channel.stopListening('MessageSent');
            };
        }
    }, [conversation]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const fetchConversation = async () => {
        try {
            const { data } = await axios.get(`/offers/${offerId}/chat`);
            setConversation(data.conversation);
            setMessages(data.messages);
        } catch (e) {
            console.error('Error fetching conversation', e);
        }
    };

    const sendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newMessage.trim() || !conversation) return;

        const messageText = newMessage;
        setNewMessage('');

        // Optimistic UI update
        const tempId = Date.now();
        const optimisticMessage: Message = {
            id: tempId,
            body: messageText,
            user_id: currentUser.id,
            user: { id: currentUser.id, name: currentUser.name },
            created_at: new Date().toISOString()
        };
        setMessages(prev => [...prev, optimisticMessage]);

        try {
            const { data } = await axios.post('/chat/message', {
                conversation_id: conversation.id,
                body: messageText
            });
            // Replace optimistic message with actual
            setMessages(prev => prev.map(m => m.id === tempId ? data : m));
        } catch (e) {
            console.error('Error sending message', e);
            setMessages(prev => prev.filter(m => m.id !== tempId));
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                <Button variant="outline" size="sm" className="gap-2">
                    <MessageCircle className="w-4 h-4" />
                    {triggerText}
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] p-0 overflow-hidden flex flex-col h-[500px]">
                <DialogHeader className="bg-primary text-primary-foreground p-4">
                    <DialogTitle className="flex items-center">
                        <MessageCircle className="w-5 h-5 mr-2" />
                        Offer Discussion
                    </DialogTitle>
                </DialogHeader>
                
                <div className="flex-1 overflow-y-auto p-4 bg-muted/30 space-y-4 flex flex-col">
                    {messages.length === 0 ? (
                        <div className="flex-1 flex items-center justify-center text-sm text-muted-foreground text-center px-4">
                            Start the discussion! Messages sent here are only visible to you and the other party.
                        </div>
                    ) : (
                        messages.map((msg, i) => {
                            const isMe = msg.user_id === currentUser.id;
                            return (
                                <div key={msg.id || i} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                                    <div className={`text-xs mb-1 text-muted-foreground`}>
                                        {isMe ? 'You' : msg.user?.name}
                                    </div>
                                    <div className={`px-3 py-2 rounded-2xl max-w-[85%] text-sm shadow-sm ${isMe ? 'bg-primary text-primary-foreground rounded-tr-none' : 'bg-card border border-border text-card-foreground rounded-tl-none'}`}>
                                        {msg.body}
                                    </div>
                                </div>
                            );
                        })
                    )}
                    <div ref={messagesEndRef} />
                </div>

                <div className="p-3 border-t border-border bg-background">
                    <form onSubmit={sendMessage} className="flex w-full space-x-2">
                        <Input 
                            value={newMessage}
                            onChange={e => setNewMessage(e.target.value)}
                            placeholder="Type a message..." 
                            className="h-10 bg-background text-foreground"
                            disabled={!conversation}
                        />
                        <Button type="submit" size="sm" disabled={!newMessage.trim() || !conversation} className="h-10 px-4">
                            Send
                        </Button>
                    </form>
                </div>
            </DialogContent>
        </Dialog>
    );
}
