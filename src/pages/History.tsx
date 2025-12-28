import { useState, useEffect } from 'react';
import { Clock, Heart, Trash2 } from 'lucide-react';
import { mockBackend } from '../services/mockBackend';
import { type PromptEntity, type ImageEntity } from '../types/backend';

export default function History() {
    const [activeTab, setActiveTab] = useState<'prompts' | 'images'>('prompts');
    const [prompts, setPrompts] = useState<PromptEntity[]>([]);
    const [images, setImages] = useState<ImageEntity[]>([]);

    useEffect(() => {
        loadData();
    }, [activeTab]);

    const loadData = () => {
        setPrompts(mockBackend.getPrompts());
        setImages(mockBackend.getImages());
    };

    // Helper to format date relative (simplified)
    const formatTime = (iso: string) => new Date(iso).toLocaleString();

    // Helper to get summary of prompt config
    const getPromptSummary = (config: Record<string, string>) => {
        const keys = Object.keys(config);
        if (keys.length === 0) return "Empty prompt";
        // Just take first 3 values for summary
        return keys.slice(0, 3).map(k => config[k]).join(' • '); // NOTE: In real app map valueId to label
    };

    const deletePrompt = (e: React.MouseEvent, id: string) => {
        e.stopPropagation();
        if (confirm('Delete this prompt history?')) {
            mockBackend.deletePrompt(id);
            loadData();
        }
    };

    const deleteImage = (e: React.MouseEvent, id: string) => {
        e.stopPropagation();
        if (confirm('Delete this image?')) {
            mockBackend.deleteImage(id);
            loadData();
        }
    };

    return (
        <div className="pb-32 pt-6 px-4 md:px-0">
            <header className="mb-8">
                <h1 className="text-3xl font-bold mb-2">History</h1>
                <div className="flex p-1 bg-white/5 rounded-xl w-fit border border-white/10">
                    <button
                        onClick={() => setActiveTab('prompts')}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'prompts' ? 'bg-primary/20 text-primary shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
                    >
                        Prompt History
                    </button>
                    <button
                        onClick={() => setActiveTab('images')}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'images' ? 'bg-primary/20 text-primary shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
                    >
                        Image History
                    </button>
                </div>
            </header>

            {activeTab === 'prompts' ? (
                <div className="space-y-4">
                    {prompts.length === 0 && <p className="text-muted-foreground text-center py-10">No prompts yet.</p>}

                    {prompts.map((prompt) => (
                        <div key={prompt.id} className="glass-card rounded-2xl p-4 flex items-start gap-4 hover:border-white/30 transition-colors cursor-pointer group">
                            <div className="p-3 rounded-xl bg-purple-500/10 text-purple-500">
                                <Clock size={20} />
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start mb-1">
                                    <h3 className="font-semibold text-sm">Prompt #{prompt.id.slice(0, 8)}</h3>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                mockBackend.toggleFavoritePrompt(prompt.id);
                                                loadData();
                                            }}
                                            className={`transition-colors ${prompt.isFavorite ? 'text-red-500' : 'text-muted-foreground hover:text-red-500 opacity-0 group-hover:opacity-100'}`}
                                        >
                                            <Heart size={16} fill={prompt.isFavorite ? "currentColor" : "none"} />
                                        </button>
                                        <button
                                            onClick={(e) => deletePrompt(e, prompt.id)}
                                            className="text-muted-foreground hover:text-red-500 opacity-0 group-hover:opacity-100 transition-colors"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </div>
                                <p className="text-xs text-muted-foreground line-clamp-2">
                                    {getPromptSummary(prompt.config)}
                                </p>
                                <span className="text-[10px] text-muted-foreground mt-2 block">{formatTime(prompt.createdAt)}</span>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {images.length === 0 && <div className="col-span-full text-center text-muted-foreground py-10">No generated images yet.</div>}

                    {images.map((img) => (
                        <div key={img.id} className="aspect-square rounded-2xl bg-white/5 overflow-hidden relative group border border-white/10">
                            <img src={img.url} alt="Generated" className="w-full h-full object-cover" />

                            <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                                <button
                                    onClick={(e) => deleteImage(e, img.id)}
                                    className="p-1.5 rounded-lg bg-black/50 backdrop-blur text-white hover:bg-red-500/80 transition-colors"
                                >
                                    <Trash2 size={14} />
                                </button>
                            </div>
                            <div className="absolute bottom-2 left-2 right-2">
                                <div className="bg-black/60 backdrop-blur-md rounded-lg px-2 py-1 text-[10px] text-white/80 truncate">
                                    Batch #{img.batchId.slice(0, 4)}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
