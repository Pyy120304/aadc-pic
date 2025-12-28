import { useState, useEffect } from 'react';
import { PROMPT_FRAMES } from '../data/promptConfig';
import PromptFrame from '../components/studio/PromptFrame';
import { Save, Image as ImageIcon, Plus, Zap, Loader2, X } from 'lucide-react';
import { usePromptStore } from '../store/usePromptStore';
import { mockBackend } from '../services/mockBackend';
import { useNavigate } from 'react-router-dom';
import ReferenceManager from '../components/studio/ReferenceManager';

export default function Studio() {
    const { selections } = usePromptStore();
    const navigate = useNavigate();
    const [isGenerating, setIsGenerating] = useState(false);
    const [credits, setCredits] = useState(0);
    const [batchSize, setBatchSize] = useState<1 | 4 | 6>(1);

    // Reference State
    const [showRefMgr, setShowRefMgr] = useState(false);
    const [selectedRefs, setSelectedRefs] = useState<string[]>([]);

    useEffect(() => {
        // Load initial credits
        setCredits(mockBackend.getAccount().credits);
    }, []);

    // Calculate dynamic cost
    const estimatedCost = mockBackend.calculateCost(batchSize, selectedRefs.length);

    const handleGenerate = async () => {
        setIsGenerating(true);
        try {
            const result = await mockBackend.generateImages(selections, batchSize, selectedRefs);
            if (result.success) {
                // Refresh credits
                if (result.remainingCredits !== undefined) setCredits(result.remainingCredits);
                // Navigate to history or show success
                navigate('/history');
            } else {
                alert(result.error); // Simple alert for now
            }
        } catch (error) {
            console.error("Gen failed", error);
        } finally {
            setIsGenerating(false);
        }
    };

    const removeRef = (url: string) => {
        setSelectedRefs(prev => prev.filter(r => r !== url));
    };

    return (
        <div className="pb-32 pt-6 px-2 md:px-0">
            <header className="mb-8 px-2">
                <h1 className="text-3xl font-bold mb-2">Studio</h1>
                <p className="text-muted-foreground text-sm">Configure your frame to generate consistent AI assets.</p>
            </header>

            <div className="space-y-2">
                {PROMPT_FRAMES.map((frame) => (
                    <PromptFrame key={frame.id} frame={frame} />
                ))}
            </div>

            <ReferenceManager
                isOpen={showRefMgr}
                onClose={() => setShowRefMgr(false)}
                selectedRefs={selectedRefs}
                onSelectionChange={setSelectedRefs}
            />

            {/* Floating Action Bar / Create Section */}
            <div className="fixed bottom-[80px] md:bottom-6 left-2 right-2 md:left-auto md:right-6 md:w-[400px] z-50">
                <div className="glass-card rounded-2xl p-4 shadow-2xl border-white/20 bg-background/80 backdrop-blur-xl">
                    {/* Top Row: Ref Image & Credits */}
                    <div className="flex items-center justify-between mb-4">

                        {/* Ref Button / List */}
                        <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide max-w-[200px]">
                            <button
                                onClick={() => setShowRefMgr(true)}
                                className="flex items-center gap-2 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors p-1 hover:bg-white/5 rounded-lg active:scale-95 shrink-0"
                            >
                                <div className="w-8 h-8 rounded-lg border border-dashed border-muted-foreground/50 flex items-center justify-center">
                                    <Plus size={14} />
                                </div>
                                {selectedRefs.length === 0 && "Add Reference"}
                            </button>

                            {selectedRefs.map((url, i) => (
                                <div key={i} className="relative w-8 h-8 shrink-0 rounded-lg overflow-hidden group">
                                    <img src={url} className="w-full h-full object-cover" />
                                    <button
                                        onClick={() => removeRef(url)}
                                        className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100"
                                    >
                                        <X size={12} className="text-white" />
                                    </button>
                                </div>
                            ))}
                        </div>

                        <div className="flex flex-col items-end">
                            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-500/20 text-yellow-500 text-xs font-bold">
                                <Zap size={12} className="fill-yellow-500" />
                                <span>{credits} Available</span>
                            </div>
                        </div>
                    </div>

                    {/* Action Row */}
                    <div className="flex gap-3">
                        <button
                            onClick={handleGenerate}
                            disabled={isGenerating || credits < estimatedCost}
                            className="flex-1 py-3.5 px-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white rounded-xl font-semibold text-sm shadow-lg shadow-purple-500/25 active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isGenerating ? <Loader2 size={18} className="animate-spin" /> : <ImageIcon size={18} />}
                            {isGenerating ? 'Generating...' : `Generate (${estimatedCost} Credits)`}
                        </button>
                        <button className="aspect-square bg-secondary hover:bg-secondary/80 text-secondary-foreground rounded-xl flex items-center justify-center transition-colors">
                            <Save size={20} />
                        </button>
                    </div>

                    {/* Batch Toggle */}
                    <div className="flex justify-center mt-3 gap-4">
                        <label className="flex items-center gap-2 text-xs text-muted-foreground cursor-pointer group">
                            <input
                                type="radio"
                                name="batch"
                                checked={batchSize === 1}
                                onChange={() => setBatchSize(1)}
                                className="accent-primary"
                            />
                            <span className="group-hover:text-foreground">1 Image</span>
                        </label>
                        <label className="flex items-center gap-2 text-xs text-muted-foreground cursor-pointer group">
                            <input
                                type="radio"
                                name="batch"
                                checked={batchSize === 4}
                                onChange={() => setBatchSize(4)}
                                className="accent-primary"
                            />
                            <span className="group-hover:text-foreground">4 Images</span>
                        </label>
                    </div>

                </div>
            </div>
        </div>
    );
}
