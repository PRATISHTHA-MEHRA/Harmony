import { useState } from "react";
import { Sparkles, Sun, Moon, Zap, Coffee, Heart, CloudRain, Flame } from "lucide-react";

const moods = [
	{ id: "energetic", label: "Energetic", icon: Zap, color: "from-yellow-400 to-orange-500" },
	{ id: "chill", label: "Chill", icon: Coffee, color: "from-blue-400 to-cyan-400" },
	{ id: "focus", label: "Focus", icon: Sun, color: "from-amber-400 to-yellow-400" },
	{ id: "romantic", label: "Romantic", icon: Heart, color: "from-pink-400 to-rose-500" },
	{ id: "melancholy", label: "Melancholy", icon: CloudRain, color: "from-slate-400 to-blue-500" },
	{ id: "party", label: "Party", icon: Flame, color: "from-red-500 to-orange-400" },
	{ id: "sleepy", label: "Sleepy", icon: Moon, color: "from-indigo-400 to-purple-500" },
	{ id: "inspired", label: "Inspired", icon: Sparkles, color: "from-violet-400 to-purple-400" },
];

export function MoodSelector() {
	const [selectedMood, setSelectedMood] = useState(null);

	return (
		<div className="mb-8">
			<div className="flex items-center gap-2 mb-4">
				<Sparkles className="w-5 h-5 text-primary" />
				<h2 className="text-xl font-semibold">How are you feeling?</h2>
			</div>
			<div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
				{moods.map((mood) => (
					<button
						key={mood.id}
						onClick={() => setSelectedMood(mood.id)}
						className={`flex items-center gap-2 px-5 py-3 rounded-full transition-all duration-300 whitespace-nowrap ${
							selectedMood === mood.id
								? `bg-gradient-to-r ${mood.color} text-white shadow-lg scale-105`
								: "bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80"
						}`}
					>
						<mood.icon className="w-4 h-4" />
						<span className="font-medium">{mood.label}</span>
					</button>
				))}
			</div>
		</div>
	);
}
