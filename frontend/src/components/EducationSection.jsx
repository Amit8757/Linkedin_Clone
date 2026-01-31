import { useState } from "react";
import { School, Plus, X } from "lucide-react";
import axiosInstance from "../lib/axios";
import toast from "react-hot-toast";

const EducationSection = ({ userData, isOwnProfile, onSave }) => {
    const [isAdding, setIsAdding] = useState(false);
    const [newEducation, setNewEducation] = useState({
        school: "",
        degree: "",
        fieldOfStudy: "",
        startDate: "",
        endDate: "",
    });

    const handleAddEducation = async () => {
        if (!newEducation.school || !newEducation.degree || !newEducation.startDate) {
            return toast.error("Please fill in required fields");
        }

        try {
            const res = await axiosInstance.put("/users/profile", {
                education: [...userData.education, newEducation],
            });
            onSave(res.data);
            setIsAdding(false);
            setNewEducation({
                school: "",
                degree: "",
                fieldOfStudy: "",
                startDate: "",
                endDate: "",
            });
            toast.success("Education added successfully");
        } catch (error) {
            toast.error("Failed to add education");
        }
    };

    const handleDeleteEducation = async (id) => {
        try {
            const res = await axiosInstance.put("/users/profile", {
                education: userData.education.filter((edu) => edu._id !== id),
            });
            onSave(res.data);
            toast.success("Education removed successfully");
        } catch (error) {
            toast.error("Failed to remove education");
        }
    };

    const formatDate = (dateString) => {
        if (!dateString) return "Present";
        const date = new Date(dateString);
        return date.toLocaleDateString("en-US", { year: "numeric" });
    };

    return (
        <div className='bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6'>
            <div className='flex justify-between items-center mb-4'>
                <h2 className='text-xl font-bold text-gray-900'>Education</h2>
                {isOwnProfile && (
                    <button
                        onClick={() => setIsAdding(!isAdding)}
                        className='p-1.5 hover:bg-gray-100 rounded-full text-gray-600 transition'
                    >
                        {isAdding ? <X size={24} /> : <Plus size={24} />}
                    </button>
                )}
            </div>

            <div className='space-y-6'>
                {userData.education.map((edu, index) => (
                    <div key={edu._id} className={`flex group ${index !== userData.education.length - 1 ? 'border-b border-gray-100 pb-6' : ''}`}>
                        <div className='mr-4'>
                            <div className='p-2 bg-white border border-gray-200 rounded text-gray-400'>
                                <School size={32} />
                            </div>
                        </div>
                        <div className='flex-1'>
                            <div className='flex justify-between items-start'>
                                <div>
                                    <h3 className='font-bold text-lg text-gray-900'>{edu.school}</h3>
                                    <p className='text-gray-800 font-medium text-sm'>{edu.degree}, {edu.fieldOfStudy}</p>
                                    <p className='text-gray-500 text-xs mt-0.5'>
                                        {formatDate(edu.startDate)} – {formatDate(edu.endDate)}
                                    </p>
                                </div>
                                {isOwnProfile && (
                                    <button
                                        onClick={() => handleDeleteEducation(edu._id)}
                                        className='text-red-500 opacity-0 group-hover:opacity-100 p-1.5 hover:bg-red-50 rounded-full transition duration-200'
                                    >
                                        <X size={20} />
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {isAdding && (
                <div className='mt-8 space-y-4 bg-gray-50 p-5 rounded-lg border border-gray-200'>
                    <h3 className='font-semibold text-gray-900'>Add Education</h3>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                        <input
                            type='text'
                            placeholder='School *'
                            value={newEducation.school}
                            onChange={(e) => setNewEducation({ ...newEducation, school: e.target.value })}
                            className='w-full border rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none transition'
                        />
                        <input
                            type='text'
                            placeholder='Degree *'
                            value={newEducation.degree}
                            onChange={(e) => setNewEducation({ ...newEducation, degree: e.target.value })}
                            className='w-full border rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none transition'
                        />
                    </div>
                    <input
                        type='text'
                        placeholder='Field of Study'
                        value={newEducation.fieldOfStudy}
                        onChange={(e) => setNewEducation({ ...newEducation, fieldOfStudy: e.target.value })}
                        className='w-full border rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none transition'
                    />
                    <div className='flex items-center space-x-4'>
                        <div className='w-full'>
                            <label className='block text-xs font-medium text-gray-500 mb-1'>Start Date *</label>
                            <input
                                type='date'
                                value={newEducation.startDate}
                                onChange={(e) => setNewEducation({ ...newEducation, startDate: e.target.value })}
                                className='w-full border rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none transition'
                            />
                        </div>
                        <div className='w-full'>
                            <label className='block text-xs font-medium text-gray-500 mb-1'>End Date</label>
                            <input
                                type='date'
                                value={newEducation.endDate}
                                onChange={(e) => setNewEducation({ ...newEducation, endDate: e.target.value })}
                                className='w-full border rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none transition'
                            />
                        </div>
                    </div>
                    <div className='flex justify-end space-x-3 mt-4 border-t pt-4'>
                        <button
                            onClick={() => setIsAdding(false)}
                            className='px-4 py-2 text-sm font-semibold text-gray-600 hover:text-gray-900 transition'
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleAddEducation}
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

export default EducationSection;
