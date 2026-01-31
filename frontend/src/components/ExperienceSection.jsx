import { useState } from "react";
import { Briefcase, Plus, X, Pencil } from "lucide-react";
import axiosInstance from "../lib/axios";
import toast from "react-hot-toast";

const ExperienceSection = ({ userData, isOwnProfile, onSave }) => {
    const [isAdding, setIsAdding] = useState(false);
    const [newExperience, setNewExperience] = useState({
        title: "",
        company: "",
        startDate: "",
        endDate: "",
        description: "",
        currentlyWorking: false,
    });

    const [expandedIds, setExpandedIds] = useState([]);

    const toggleExpand = (id) => {
        setExpandedIds((prev) =>
            prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
        );
    };

    const handleAddExperience = async () => {
        if (!newExperience.title || !newExperience.company || !newExperience.startDate) {
            return toast.error("Please fill in required fields");
        }

        try {
            const res = await axiosInstance.put("/users/profile", {
                experience: [...userData.experience, newExperience],
            });
            onSave(res.data);
            setIsAdding(false);
            setNewExperience({
                title: "",
                company: "",
                startDate: "",
                endDate: "",
                description: "",
                currentlyWorking: false,
            });
            toast.success("Experience added");
        } catch (error) {
            toast.error("Failed to add experience");
        }
    };

    const handleDeleteExperience = async (id) => {
        try {
            const res = await axiosInstance.put("/users/profile", {
                experience: userData.experience.filter((exp) => exp._id !== id),
            });
            onSave(res.data);
            toast.success("Experience removed");
        } catch (error) {
            toast.error("Failed to remove experience");
        }
    };

    const formatDate = (dateString) => {
        if (!dateString) return "Present";
        const date = new Date(dateString);
        return date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
    };

    return (
        <div className='bg-white rounded-lg shadow-sm border border-gray-200 p-6'>
            <div className='flex justify-between items-center mb-4'>
                <h2 className='text-xl font-bold text-gray-900'>Experience</h2>
                {isOwnProfile && (
                    <div className='flex space-x-2'>
                        <button
                            onClick={() => setIsAdding(!isAdding)}
                            className='p-1.5 hover:bg-gray-100 rounded-full text-gray-600 transition'
                        >
                            <Plus size={24} />
                        </button>
                        <button className='p-1.5 hover:bg-gray-100 rounded-full text-gray-600 transition'>
                            <Pencil size={20} />
                        </button>
                    </div>
                )}
            </div>

            <div className='space-y-6'>
                {userData.experience.map((exp, index) => {
                    const isExpanded = expandedIds.includes(exp._id);
                    const shouldShowExpand = exp.description?.length > 100;

                    return (
                        <div key={exp._id} className={`flex group ${index !== userData.experience.length - 1 ? 'border-b border-gray-100 pb-6' : ''}`}>
                            <div className='mr-4'>
                                <div className='p-2 bg-white border border-gray-200 rounded text-gray-400'>
                                    <Briefcase size={32} />
                                </div>
                            </div>
                            <div className='flex-1'>
                                <div className='flex justify-between items-start'>
                                    <div>
                                        <h3 className='font-bold text-lg text-gray-900'>{exp.title}</h3>
                                        <p className='text-gray-800 font-medium text-sm'>{exp.company} · Full-time</p>
                                        <p className='text-gray-500 text-xs mt-0.5'>
                                            {formatDate(exp.startDate)} – {exp.currentlyWorking ? "Present" : formatDate(exp.endDate)}
                                        </p>
                                        <div className='mt-3 text-sm text-gray-800 leading-relaxed'>
                                            {isExpanded ? exp.description : `${exp.description?.substring(0, 150)}${shouldShowExpand ? '...' : ''}`}
                                            {shouldShowExpand && (
                                                <button
                                                    onClick={() => toggleExpand(exp._id)}
                                                    className='block mt-1 text-gray-500 font-semibold hover:text-primary'
                                                >
                                                    {isExpanded ? "see less" : "...see more"}
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                    {isOwnProfile && (
                                        <button
                                            onClick={() => handleDeleteExperience(exp._id)}
                                            className='text-red-500 opacity-0 group-hover:opacity-100 p-1.5 hover:bg-red-50 rounded-full transition duration-200'
                                        >
                                            <X size={20} />
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {isAdding && (
                <div className='mt-8 space-y-4 bg-gray-50 p-5 rounded-lg border border-gray-200'>
                    <h3 className='font-semibold text-gray-900'>Add Experience</h3>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                        <input
                            type='text'
                            placeholder='Title *'
                            value={newExperience.title}
                            onChange={(e) => setNewExperience({ ...newExperience, title: e.target.value })}
                            className='w-full border rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none transition'
                        />
                        <input
                            type='text'
                            placeholder='Company *'
                            value={newExperience.company}
                            onChange={(e) => setNewExperience({ ...newExperience, company: e.target.value })}
                            className='w-full border rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none transition'
                        />
                    </div>
                    <div className='flex items-center space-x-4'>
                        <div className='w-full'>
                            <label className='block text-xs font-medium text-gray-500 mb-1'>Start Date *</label>
                            <input
                                type='date'
                                value={newExperience.startDate}
                                onChange={(e) => setNewExperience({ ...newExperience, startDate: e.target.value })}
                                className='w-full border rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none transition'
                            />
                        </div>
                        <div className='w-full'>
                            <label className='block text-xs font-medium text-gray-500 mb-1'>End Date</label>
                            <input
                                type='date'
                                value={newExperience.endDate}
                                onChange={(e) => setNewExperience({ ...newExperience, endDate: e.target.value })}
                                disabled={newExperience.currentlyWorking}
                                className='w-full border rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none transition disabled:bg-gray-100 disabled:text-gray-400'
                            />
                        </div>
                    </div>
                    <div className='flex items-center'>
                        <input
                            type='checkbox'
                            checked={newExperience.currentlyWorking}
                            onChange={(e) => setNewExperience({ ...newExperience, currentlyWorking: e.target.checked })}
                            id='currently-working'
                            className='w-4 h-4 text-primary rounded focus:ring-primary'
                        />
                        <label htmlFor='currently-working' className='ml-2 text-sm text-gray-700 select-none'>
                            I am currently working in this role
                        </label>
                    </div>
                    <textarea
                        placeholder='Description (optional)'
                        value={newExperience.description}
                        onChange={(e) => setNewExperience({ ...newExperience, description: e.target.value })}
                        className='w-full border rounded-md px-3 py-3 text-sm focus:ring-2 focus:ring-primary outline-none transition min-h-[120px]'
                    />
                    <div className='flex justify-end space-x-3 mt-4 border-t pt-4'>
                        <button
                            onClick={() => setIsAdding(false)}
                            className='px-4 py-2 text-sm font-semibold text-gray-600 hover:text-gray-900 transition'
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleAddExperience}
                            className='bg-primary text-white px-6 py-2 rounded-full text-sm font-bold shadow-sm hover:bg-secondary transition'
                        >
                            Save
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ExperienceSection;
