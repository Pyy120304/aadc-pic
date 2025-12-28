import { type PromptFrame as IPromptFrame } from '../../data/promptConfig';
import { usePromptStore } from '../../store/usePromptStore';
import FeatureButton from './FeatureButton';

interface PromptFrameProps {
    frame: IPromptFrame;
}

export default function PromptFrame({ frame }: PromptFrameProps) {
    const { selections, setSelection, clearSelection } = usePromptStore();

    return (
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 mb-6 shadow-sm">
            <h2 className="text-lg font-bold mb-4 bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent flex items-center gap-2">
                <span className="w-1 h-6 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full block"></span>
                {frame.title}
            </h2>

            <div className="space-y-6">
                {frame.features.map((feature) => (
                    <div key={feature.id}>
                        <div className="flex items-center justify-between mb-3 px-1">
                            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider text-[10px]">{feature.title}</h3>
                            {selections[feature.id] && (
                                <button
                                    onClick={() => clearSelection(feature.id)}
                                    className="text-[10px] text-destructive hover:underline opacity-80"
                                >
                                    Clear
                                </button>
                            )}
                        </div>

                        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
                            {feature.values.map((value) => {
                                const isActive = selections[feature.id] === value.id;

                                return (
                                    <FeatureButton
                                        key={value.id}
                                        label={value.label}
                                        isActive={isActive}
                                        onClick={() => {
                                            if (isActive) {
                                                clearSelection(feature.id);
                                            } else {
                                                setSelection(feature.id, value.id);
                                            }
                                        }}
                                    />
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
