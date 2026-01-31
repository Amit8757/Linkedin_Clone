import { useState } from "react";
import { Plus, X } from "lucide-react";
import axiosInstance from "../lib/axios";
import toast from "react-hot-toast";

const SkillsSection = ({ userData, isOwnProfile, onSave }) => {
    const [isAdding, setIsAdding] = useState(false);
    const [newSkill, setNewSkill] = useState("");

    const handleAddSkill = async () => {
        if (!newSkill.trim()) return;

        try {
            const res = await axiosInstance.put("/users/profile", {
                skills: [...userData.skills, newSkill.trim()],
            });
            onSave(res.data);
            setNewSkill("");
            setIsAdding(false);
            toast.success("Skill added successfully");
        } catch (error) {
            toast.error("Failed to add skill");
        }
    };

    const handleDeleteSkill = async (skillToDelete) => {
        try {
            const res = await axiosInstance.put("/users/profile", {
                skills: userData.skills.filter((skill) => skill !== skillToDelete),
            });
            onSave(res.data);
            toast.success("Skill removed successfully");
        } catch (error) {
            toast.error("Failed to remove skill");
        }
    };

    return (
        <div className='bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6'>
            <div className='flex justify-between items-center mb-4'>
                <h2 className='text-xl font-bold text-gray-900'>Skills</h2>
                {isOwnProfile && (
                    <button
                        onClick={() => setIsAdding(!isAdding)}
                        className='p-1.5 hover:bg-gray-100 rounded-full text-gray-600 transition'
                    >
                        {isAdding ? <X size={24} /> : <Plus size={24} />}
                    </button>
                )}
            </div>

            <div className='flex flex-wrap gap-2'>
                {userData.skills.map((skill, index) => (
                    <div
                        key={index}
                        className='px-3 py-1.5 bg-gray-50 border border-gray-200 text-gray-700 rounded-full text-sm font-medium flex items-center group hover:bg-gray-100 transition'
                    >
                        {skill}
                        {isOwnProfile && (
                            <button onClick={() => handleDeleteSkill(skill)} className='ml-2 text-red-500 opacity-0 group-hover:opacity-100 transition duration-200'>
                                <X size={14} />
                            </button>
                        )}
                    </div>
                ))}
            </div>

            {isAdding && (
                <div className='mt-6 flex space-x-2 bg-gray-50 p-4 rounded-lg border border-gray-200 transition-all duration-300'>
                    <input
                        type='text'
                        placeholder='Add a skill (e.g. React, UI/UX)'
                        value={newSkill}
                        onChange={(e) => setNewSkill(e.target.value)}
                        className='flex-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none transition'
                        onKeyPress={(e) => e.key === "Enter" && handleAddSkill()}
                    />
                    <div className='flex space-x-2'>
                        <button
                            onClick={() => setIsAdding(false)}
                            className='px-3 py-2 text-sm font-semibold text-gray-600 hover:text-gray-900 transition'
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleAddSkill}
                            className='bg-primary text-white px-5 py-2 rounded-full text-sm font-bold shadow-sm hover:bg-secondary transition'
                        >
                            Add
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SkillsSection;
