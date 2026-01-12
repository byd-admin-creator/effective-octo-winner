export type Question = {
    id: number;
    text: string;
    options: string[];
};

export const questions: Question[] = [
    {
        id: 1,
        text: "What’s my favorite food?",
        options: ["Jollof rice", "Indomie", "Shawarma", "You"],
    },
    {
        id: 2,
        text: "What do I enjoy drinking the most?",
        options: ["Water", "Soft drinks", "Coffee", "Your milk"],
    },
    {
        id: 3,
        text: "My favorite color is…",
        options: ["Black", "Brown", "Blue", "Your eye colour"],
    },
    {
        id: 4,
        text: "What kind of music do I love the most?",
        options: ["Afrobeats", "R&B", "Instrumentals", "Your voice"],
    },
    {
        id: 5,
        text: "What’s my favorite thing to do when I’m free?",
        options: ["Watching movies", "Sleeping", "Being alone", "Talking to you"],
    },
    {
        id: 6,
        text: "What best describes me?",
        options: ["Quiet", "Reserved", "Emotional", "How I like talking to you"],
    },
    {
        id: 7,
        text: "What actually hurts me, even if I don’t say it?",
        options: ["Stress", "Distance", "Expectations", "The fact we’re not together"],
    },
    {
        id: 8,
        text: "What do I value the most?",
        options: ["Money", "Peace", "Growth", "You"],
    },
];
