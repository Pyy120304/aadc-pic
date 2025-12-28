import { useState, useEffect } from 'react';
import { Edit2, Trash2, Camera, Plus, X } from 'lucide-react';
import { mockBackend } from '../services/mockBackend';
import { type ProfileEntity } from '../types/backend';
import clsx from 'clsx';

export default function Profile() {
    const [profiles, setProfiles] = useState<ProfileEntity[]>([]);
    const [selectedProfileId, setSelectedProfileId] = useState<string | null>(null);

    // Modal State
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProfileId, setEditingProfileId] = useState<string | null>(null); // null = create mode

    const [formData, setFormData] = useState({
        name: "",
        images: [] as string[]
    });

    useEffect(() => {
        setProfiles(mockBackend.getProfiles());
    }, []);

    const openCreateModal = () => {
        setEditingProfileId(null);
        setFormData({ name: "", images: [] });
        setIsModalOpen(true);
    };

    const openEditModal = (profile: ProfileEntity) => {
        setEditingProfileId(profile.id);
        setFormData({
            name: profile.name,
            images: [...profile.identityImageIds]
        });
        setIsModalOpen(true);
    };

    const handleSave = () => {
        try {
            if (formData.images.length === 0) {
                alert("Please upload at least one identity image.");
                return;
            }

            if (editingProfileId) {
                // Edit Mode
                mockBackend.updateProfile(editingProfileId, {
                    name: formData.name || undefined, // undefined keeps old name if logic requires, but here we probably want to allow empty defaults? actually mockBackend handles defaults on create only. Logic: just update.
                    identityImageIds: formData.images,
                    avatarUrl: formData.images[0] // Update avatar to first image
                });
            } else {
                // Create Mode
                const nameToUse = formData.name.trim() === "" ? undefined : formData.name;
                mockBackend.createProfile(formData.images, nameToUse);
            }

            setProfiles(mockBackend.getProfiles());
            setIsModalOpen(false);
        } catch (e: any) {
            alert(e.message);
        }
    };

    const handleDelete = (id: string) => {
        if (confirm("Delete this profile? This action cannot be undone.")) {
            mockBackend.deleteProfile(id);
            setProfiles(mockBackend.getProfiles());
            if (selectedProfileId === id) setSelectedProfileId(null);
        }
    };

    // Handle real file upload
    const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const files = event.target.files;
        if (!files || files.length === 0) return;

        Array.from(files).forEach(file => {
            const reader = new FileReader();
            reader.onload = (e) => {
                const result = e.target?.result as string;
                if (result) {
                    setFormData(prev => ({ ...prev, images: [...prev.images, result] }));
                }
            };
            reader.readAsDataURL(file);
        });
    };

    return (
        <div className="pb-32 pt-6 px-4 md:px-0 relative min-h-screen">
            <header className="mb-8 flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold mb-2">Profiles</h1>
                    <p className="text-muted-foreground text-sm">Manage your AI identities.</p>
                </div>
                <button
                    onClick={openCreateModal}
                    className="p-2 rounded-xl bg-primary text-primary-foreground hover:opacity-90 transition-colors shadow-lg shadow-primary/25"
                >
                    <Plus size={24} />
                </button>
            </header>

            {/* Profile Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {profiles.length === 0 && !isModalOpen && (
                    <div className="col-span-full py-20 text-center text-muted-foreground border-2 border-dashed border-white/10 rounded-3xl">
                        <p>No profiles found.</p>
                        <button onClick={openCreateModal} className="text-primary hover:underline mt-2">Create your first identity</button>
                    </div>
                )}

                {profiles.map((profile) => {
                    const isSelected = selectedProfileId === profile.id;
                    return (
                        <div
                            key={profile.id}
                            onClick={() => setSelectedProfileId(profile.id)}
                            className={clsx(
                                "glass-card rounded-3xl p-6 relative overflow-hidden transition-all duration-300 cursor-pointer border-2",
                                isSelected ? "border-primary/50 bg-white/10" : "border-transparent hover:border-white/20"
                            )}
                        >
                            {/* Action Overlay (Visible on Select) */}
                            {isSelected && (
                                <div className="absolute top-4 right-4 flex gap-2 z-10 animate-in fade-in zoom-in duration-200">
                                    <button
                                        onClick={(e) => { e.stopPropagation(); openEditModal(profile); }}
                                        className="p-2 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur text-foreground shadow-sm"
                                    >
                                        <Edit2 size={16} />
                                    </button>
                                    <button
                                        onClick={(e) => { e.stopPropagation(); handleDelete(profile.id); }}
                                        className="p-2 rounded-full bg-red-500/20 hover:bg-red-500/30 text-red-500 backdrop-blur shadow-sm"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            )}

                            <div className="flex items-center gap-6">
                                {/* Main Identity Image */}
                                <div className="w-24 h-24 rounded-2xl overflow-hidden bg-black/20 shrink-0 border border-white/10 shadow-inner">
                                    <img src={profile.avatarUrl} alt="Identity" className="w-full h-full object-cover" />
                                </div>

                                {/* Info */}
                                <div className="flex-1 min-w-0">
                                    <h2 className={clsx("text-xl font-bold truncate", isSelected && "text-primary")}>
                                        {profile.name}
                                    </h2>
                                    <p className="text-xs text-muted-foreground mt-1">Created {new Date(profile.createdAt).toLocaleDateString()}</p>

                                    {/* Badges */}
                                    <div className="flex flex-wrap gap-2 mt-3">
                                        <span className="px-2 py-1 rounded-md bg-white/5 border border-white/10 text-[10px] text-muted-foreground font-medium">
                                            {profile.identityImageIds.length} Refs
                                        </span>
                                        <span className={clsx(
                                            "px-2 py-1 rounded-md border text-[10px] font-medium",
                                            profile.generatedImageIds.length > 0
                                                ? "bg-green-500/10 border-green-500/20 text-green-500"
                                                : "bg-white/5 border-white/10 text-muted-foreground"
                                        )}>
                                            {profile.generatedImageIds.length} Generated
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Reference Strip (Visible on Select) */}
                            {isSelected && profile.identityImageIds.length > 1 && (
                                <div className="mt-6 pt-4 border-t border-white/5">
                                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-2">Reference Images</p>
                                    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                                        {profile.identityImageIds.map((url, idx) => (
                                            <img key={idx} src={url} className="w-12 h-12 rounded-lg object-cover border border-white/10" />
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            {/* Creation/Edit Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
                    <div className="bg-[#1a1a1a] border border-white/10 rounded-3xl w-full max-w-md p-6 shadow-2xl relative">
                        <button
                            onClick={() => setIsModalOpen(false)}
                            className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-full"
                        >
                            <X size={20} />
                        </button>

                        <h2 className="text-xl font-bold mb-1">{editingProfileId ? 'Edit Profile' : 'New Profile'}</h2>
                        <p className="text-sm text-muted-foreground mb-6">
                            {editingProfileId ? 'Update your identity reference.' : 'Create a new identity reference.'}
                        </p>

                        <div className="space-y-4">
                            {/* Name Input */}
                            <div>
                                <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Profile Name</label>
                                <input
                                    type="text"
                                    placeholder="e.g. profile_1"
                                    className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary/50 transition-colors"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>

                            {/* Image Upload Area */}
                            <div>
                                <label className="text-xs font-medium text-muted-foreground mb-1.5 block">
                                    Identity Images <span className="text-red-500">*</span>
                                </label>
                                <div className="grid grid-cols-4 gap-2 mb-2">
                                    {formData.images.map((url, idx) => (
                                        <div key={idx} className="aspect-square rounded-lg relative group overflow-hidden">
                                            <img src={url} className="w-full h-full object-cover" />
                                            <button
                                                onClick={() => setFormData(p => ({ ...p, images: p.images.filter((_, i) => i !== idx) }))}
                                                className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                                            >
                                                <X size={16} />
                                            </button>
                                        </div>
                                    ))}
                                    <label className="aspect-square rounded-lg border border-dashed border-white/20 hover:border-primary/50 hover:bg-primary/5 flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer">
                                        <Camera size={20} className="text-muted-foreground" />
                                        <input
                                            type="file"
                                            accept="image/*"
                                            multiple
                                            className="hidden"
                                            onChange={handleFileUpload}
                                        />
                                    </label>
                                </div>
                            </div>

                            <button
                                onClick={handleSave}
                                disabled={formData.images.length === 0}
                                className="w-full py-3.5 bg-primary text-primary-foreground rounded-xl font-semibold text-sm hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all mt-4"
                            >
                                {editingProfileId ? 'Save Changes' : 'Create Profile'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
