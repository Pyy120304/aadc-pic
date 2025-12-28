import { useState, useEffect } from 'react';
import { Camera, X, Check, Users } from 'lucide-react';
import clsx from 'clsx';
import { mockBackend } from '../../services/mockBackend';
import { type ProfileEntity } from '../../types/backend';

interface ReferenceManagerProps {
    isOpen: boolean;
    onClose: () => void;
    selectedRefs: string[];
    onSelectionChange: (refs: string[]) => void;
}

export default function ReferenceManager({ isOpen, onClose, selectedRefs, onSelectionChange }: ReferenceManagerProps) {
    const [activeTab, setActiveTab] = useState<'upload' | 'profile'>('upload');
    const [profiles, setProfiles] = useState<ProfileEntity[]>([]);

    // For "Upload" simulation
    const [uploadedImages, setUploadedImages] = useState<string[]>([]);

    useEffect(() => {
        if (isOpen) {
            setProfiles(mockBackend.getProfiles());
        }
    }, [isOpen]);

    if (!isOpen) return null;

    const toggleSelection = (url: string) => {
        if (selectedRefs.includes(url)) {
            onSelectionChange(selectedRefs.filter(r => r !== url));
        } else {
            onSelectionChange([...selectedRefs, url]);
        }
    };

    const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const files = event.target.files;
        if (!files || files.length === 0) return;

        Array.from(files).forEach(file => {
            const reader = new FileReader();
            reader.onload = (e) => {
                const result = e.target?.result as string;
                if (result) {
                    setUploadedImages(prev => [...prev, result]);
                    toggleSelection(result);
                }
            };
            reader.readAsDataURL(file);
        });
    };

    return (
        <div className="fixed inset-0 z-[60] flex flex-col justify-end md:justify-center items-center bg-black/60 backdrop-blur-sm animate-in fade-in">
            <div className="w-full md:w-[600px] h-[80vh] md:h-[600px] bg-[#1a1a1a] border-t md:border border-white/10 rounded-t-3xl md:rounded-3xl flex flex-col shadow-2xl relative">

                {/* Header */}
                <div className="p-4 border-b border-white/5 flex justify-between items-center">
                    <h2 className="text-xl font-bold">Add References</h2>
                    <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full">
                        <X size={20} />
                    </button>
                </div>

                {/* Tabs */}
                <div className="flex p-2 gap-2 border-b border-white/5">
                    <button
                        onClick={() => setActiveTab('upload')}
                        className={clsx(
                            "flex-1 py-3 rounded-xl text-sm font-medium flex items-center justify-center gap-2 transition-all",
                            activeTab === 'upload' ? "bg-primary/20 text-primary" : "hover:bg-white/5 text-muted-foreground"
                        )}
                    >
                        <Camera size={18} />
                        Upload
                    </button>
                    <button
                        onClick={() => setActiveTab('profile')}
                        className={clsx(
                            "flex-1 py-3 rounded-xl text-sm font-medium flex items-center justify-center gap-2 transition-all",
                            activeTab === 'profile' ? "bg-primary/20 text-primary" : "hover:bg-white/5 text-muted-foreground"
                        )}
                    >
                        <Users size={18} />
                        From Profiles
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-4">
                    {activeTab === 'upload' ? (
                        <div className="grid grid-cols-3 gap-3">
                            <label className="aspect-square rounded-xl border-2 border-dashed border-white/20 hover:border-primary/50 hover:bg-primary/5 flex flex-col gap-2 items-center justify-center transition-colors text-muted-foreground hover:text-primary cursor-pointer">
                                <Camera size={24} />
                                <span className="text-xs">Tap to Upload</span>
                                <input
                                    type="file"
                                    accept="image/*"
                                    multiple
                                    className="hidden"
                                    onChange={handleFileUpload}
                                />
                            </label>

                            {/* Show previously uploaded local images */}
                            {uploadedImages.map((url, idx) => (
                                <div
                                    key={idx}
                                    onClick={() => toggleSelection(url)}
                                    className="aspect-square rounded-xl overflow-hidden relative cursor-pointer group"
                                >
                                    <img src={url} className={clsx("w-full h-full object-cover transition-all", selectedRefs.includes(url) ? "opacity-100" : "opacity-60 grayscale")} />
                                    {selectedRefs.includes(url) && (
                                        <div className="absolute inset-0 border-2 border-primary rounded-xl flex items-center justify-center bg-primary/20">
                                            <div className="bg-primary text-white rounded-full p-1"><Check size={16} /></div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {profiles.length === 0 && <p className="text-center text-muted-foreground py-10">No profiles found.</p>}

                            {profiles.map(profile => (
                                <div key={profile.id}>
                                    <h3 className="text-sm font-bold text-muted-foreground mb-3 px-1">{profile.name} Identities</h3>
                                    <div className="grid grid-cols-4 gap-3">
                                        {profile.identityImageIds.map((url, idx) => (
                                            <div
                                                key={idx}
                                                onClick={() => toggleSelection(url)}
                                                className="aspect-square rounded-xl overflow-hidden relative cursor-pointer"
                                            >
                                                <img src={url} className={clsx("w-full h-full object-cover", selectedRefs.includes(url) ? "" : "opacity-60")} />
                                                {selectedRefs.includes(url) && (
                                                    <div className="absolute inset-0 border-2 border-primary rounded-xl flex items-center justify-center bg-primary/20">
                                                        <div className="bg-primary text-white rounded-full p-1"><Check size={16} /></div>
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer Cost Summary */}
                <div className="p-4 border-t border-white/10 bg-black/20 backdrop-blur safe-area-bottom">
                    <div className="flex justify-between items-center mb-3">
                        <span className="text-sm text-muted-foreground">{selectedRefs.length} Selected</span>
                        <span className="text-sm font-bold text-yellow-500">+{selectedRefs.length * 2} Credit Cost</span>
                    </div>
                    <button onClick={onClose} className="w-full py-3 bg-primary text-primary-foreground font-bold rounded-xl">
                        Done
                    </button>
                </div>

            </div>
        </div>
    );
}
