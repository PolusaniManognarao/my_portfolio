export interface Project {
    id: string;
    title: string;
    category: 'Characters' | 'Environments' | 'Animations' | 'Props';
    description: string;
    thumbnail: string;
    heroImage: string;
    tools: string[];
    specs?: {
        polyCount: string;
        materials: string;
        rigging: string;
        renderTime: string;
    };
    images: string[];
}

export type ViewState = 'HOME' | 'PROJECT_DETAIL' | 'CONTACT';

export interface ContactFormData {
    name: string;
    email: string;
    subject: string;
    message: string;
}
