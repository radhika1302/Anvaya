import { create } from "zustand";
import toast from "react-hot-toast";
import { axiosInstance } from "../lib/axios";
import { useAuthStore } from "./useAuthStore";

export const useChatStore = create((set) => ({
    messages: [],
    users: [],
    selectedUser: null,
    isUsersLoading: false,
    isMessageLoading: false,

    getUsers: async () => {
        set({ isUsersLoading: true });
        try {
            const res = await axiosInstance.get("/messages/users");
            set({ users: res.data });
        } catch (error) {
            toast.error(error?.response?.data?.message || "Failed to load users.");
        } finally {
            set({ isUsersLoading: false });
        }
    },

    getMessages: async (userId) => {
        set({ isMessageLoading: true });
        try {
            const res = await axiosInstance.get(`/messages/${userId}`);
            set({ messages: res.data });
        } catch (error) {
            toast.error(error?.response?.data?.message || "Failed to load messages.");
        } finally {
            set({ isMessageLoading: false });
        }
    },

    sendMessage: async (messageData) => {
        const { selectedUser, messages } = useChatStore.getState(); // Fixed get() issue

        if (!selectedUser) { // Added check for selected user
            toast.error("No user selected.");
            return;
        }

        try {
            const res = await axiosInstance.post(`/messages/send/${selectedUser._id}`, messageData);
            set({ messages: [...messages, res.data] });
        } catch (error) {
            toast.error(error?.response?.data?.message || "Failed to send message.");
        }
    },

    subscribeToMessages: () => {
        const { selectedUser } = useChatStore.getState(); // Use getState() instead of get()
        if (!selectedUser) return;
    
        const socket = useAuthStore.getState().socket;
        if (!socket) {
            console.error("Socket is not connected");
            return;
        }
    
        socket.off("newMessage"); // Prevent duplicate event listeners
    
        socket.on("newMessage", (newMessage) => {
            set((state) => ({ messages: [...state.messages, newMessage] }));
        });
    },
    

    unsubscribeFromMessages: () => {
        const socket = useAuthStore.getState().socket;
        if (!socket) return;
    
        socket.off("newMessage");
    },
    
    setSelectedUser: (selectedUser) => {
        set({ selectedUser });
        useChatStore.getState().getMessages(selectedUser._id); // Fetch messages when selecting user
    },
    
}));
