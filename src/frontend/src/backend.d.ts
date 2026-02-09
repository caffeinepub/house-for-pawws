import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export type TOSAcceptanceId = bigint;
export interface InquiryMessage {
    id: InquiryId;
    createdAt: Time;
    senderDisplayName: string;
    submittedBy: Principal;
    message: string;
    senderName: string;
    senderEmail: string;
    petId: PetId;
}
export type Time = bigint;
export interface TOSAcceptanceRecord {
    id: TOSAcceptanceId;
    termsVersion: bigint;
    userId: Principal;
    acceptedAt: Time;
}
export interface AdminDashboardStats {
    totalPets: bigint;
    totalMessages: bigint;
    adoptedPets: bigint;
    totalTOSAcceptedUsers: bigint;
    availablePets: bigint;
    pendingPets: bigint;
    totalInquiries: bigint;
    userAnalytics: Array<UserAnalytics>;
    totalApplications: bigint;
}
export type InquiryId = string;
export interface AdopterInfo {
    displayName: string;
    name: string;
    email: string;
    preferences: string;
    address: string;
    phone: string;
}
export interface PetProfile {
    id: PetId;
    age: bigint;
    status: PetStatus;
    creator?: Principal;
    owner?: Principal;
    name: string;
    createdAt: Time;
    size: string;
    description: string;
    medicalHistory: string;
    petType: string;
    isHidden: boolean;
    breed: string;
    location: string;
    photos: Array<ExternalBlob>;
}
export type PetId = string;
export type MessageId = bigint;
export interface MessageStatus {
    read?: Time;
    sent?: Time;
    delivered?: Time;
}
export interface UserAnalytics {
    userType: string;
    displayName: string;
    fullName: string;
    email: string;
}
export interface MessageThread {
    participants: Array<Principal>;
    lastMessage?: ChatMessage;
}
export interface ChatMessage {
    id: MessageId;
    status: MessageStatus;
    content: string;
    senderDisplayName: string;
    sender: Principal;
    receiverDisplayName: string;
    timestamp: Time;
    receiver: Principal;
}
export interface AdoptionApplication {
    id: ApplicationId;
    status: string;
    submittedAt: Time;
    submittedBy: Principal;
    message: string;
    petId: PetId;
    adopter: AdopterInfo;
}
export type ApplicationId = string;
export interface UserProfile {
    displayName: string;
    name: string;
    tosAgreementVersion?: bigint;
    email: string;
    address: string;
    phone: string;
    tosAcceptedAt?: Time;
}
export enum PetStatus {
    pending = "pending",
    available = "available",
    adopted = "adopted"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    acceptTOS(termsVersion: bigint): Promise<void>;
    addPet(pet: PetProfile): Promise<void>;
    adminRemovePet(petId: PetId): Promise<void>;
    adminUpdatePet(petId: PetId, updatedPet: PetProfile): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    canUploadPets(): Promise<boolean>;
    canUsePlatformFeatures(): Promise<boolean>;
    completeCaptcha(): Promise<void>;
    deleteListing(petId: PetId): Promise<void>;
    filterPetsByAge(minAge: bigint, maxAge: bigint): Promise<Array<PetProfile>>;
    filterPetsByBreed(breed: string): Promise<Array<PetProfile>>;
    filterPetsByStatus(status: PetStatus): Promise<Array<PetProfile>>;
    getAdminDashboardStats(): Promise<AdminDashboardStats>;
    getAllApplications(): Promise<Array<AdoptionApplication>>;
    getAllInquiries(): Promise<Array<InquiryMessage>>;
    getAllMessagesWithUser(otherUser: Principal): Promise<Array<ChatMessage>>;
    getAllTOSAcceptanceRecords(): Promise<Array<TOSAcceptanceRecord>>;
    getApplication(applicationId: ApplicationId): Promise<AdoptionApplication>;
    getApplicationsByPet(petId: PetId): Promise<Array<AdoptionApplication>>;
    getAvailablePets(): Promise<Array<PetProfile>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getInbox(): Promise<Array<MessageThread>>;
    getInboxWithDisplayNames(): Promise<Array<[Principal, string | null]>>;
    getInquiriesForPet(petId: PetId): Promise<Array<InquiryMessage>>;
    getMessageWithParticipantNames(messageId: MessageId): Promise<ChatMessage | null>;
    getMessagesWithUser(otherUser: Principal): Promise<Array<ChatMessage>>;
    getMyApplications(): Promise<Array<AdoptionApplication>>;
    getMyInquiries(): Promise<Array<InquiryMessage>>;
    getPet(petId: PetId): Promise<PetProfile>;
    getPublicPets(): Promise<Array<PetProfile>>;
    getTOSAcceptedUserEmails(): Promise<Array<string>>;
    getUserDisplayName(user: Principal): Promise<string>;
    getUserListings(user: Principal): Promise<Array<PetProfile>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    isPetOwner(petId: PetId): Promise<boolean>;
    markMessagesAsRead(sender: Principal): Promise<bigint>;
    markPetAdopted(petId: PetId): Promise<void>;
    recordTOSAcceptance(termsVersion: bigint): Promise<TOSAcceptanceId>;
    removePet(petId: PetId): Promise<void>;
    saveCallerUserProfile(displayName: string, name: string, email: string, phone: string, address: string): Promise<void>;
    searchPetsByType(petType: string): Promise<Array<PetProfile>>;
    sendMessage(receiver: Principal, content: string): Promise<void>;
    submitApplication(application: AdoptionApplication): Promise<void>;
    submitInquiry(inquiry: InquiryMessage): Promise<void>;
    updateApplicationStatus(applicationId: ApplicationId, status: string): Promise<void>;
    updatePet(petId: PetId, updatedPet: PetProfile): Promise<void>;
}
