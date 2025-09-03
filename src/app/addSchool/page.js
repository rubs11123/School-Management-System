'use client';

import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AddSchool() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitMessage, setSubmitMessage] = useState('');
    const router = useRouter();

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm();

    const onSubmit = async (data) => {
        setIsSubmitting(true);
        setSubmitMessage('');

        try {
            const formData = new FormData();
            Object.keys(data).forEach((key) => {
                if (key === 'image') {
                    if (data[key][0]) {
                        formData.append(key, data[key][0]);
                    }
                } else {
                    formData.append(key, data[key]);
                }
            });

            const response = await fetch('/api/schools', {
                method: 'POST',
                body: formData,
            });

            if (response.ok) {
                setSubmitMessage('School added successfully!');
                reset();
                setTimeout(() => {
                    router.push('/showSchools');
                }, 1500);
            } else {
                const errorData = await response.json();
                setSubmitMessage(`Error: ${errorData.error}`);
            }
        } catch (error) {
            setSubmitMessage('Error submitting form. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto">
                <div className="bg-white shadow-2xl rounded-xl p-8 border border-gray-200">
                    <div className="text-center mb-8">
                        <h1 className="text-4xl font-bold text-gray-900 mb-2">Add New School</h1>
                        <p className="text-lg text-gray-700">Enter school information below</p>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                        {/* School Name */}
                        <div>
                            <label htmlFor="name" className="block text-sm font-bold text-gray-800 mb-3">
                                School Name *
                            </label>
                            <input
                                type="text"
                                id="name"
                                {...register('name', {
                                    required: 'School name is required',
                                    minLength: {
                                        value: 2,
                                        message: 'School name must be at least 2 characters',
                                    },
                                })}
                                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 placeholder-gray-500"
                                placeholder="Enter school name"
                            />
                            {errors.name && (
                                <p className="mt-2 text-sm text-red-600 font-medium">{errors.name.message}</p>
                            )}
                        </div>

                        {/* Address */}
                        <div>
                            <label htmlFor="address" className="block text-sm font-bold text-gray-800 mb-3">
                                Address *
                            </label>
                            <textarea
                                id="address"
                                {...register('address', {
                                    required: 'Address is required',
                                    minLength: {
                                        value: 5,
                                        message: 'Address must be at least 5 characters',
                                    },
                                })}
                                rows={3}
                                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 placeholder-gray-500"
                                placeholder="Enter school address"
                            />
                            {errors.address && (
                                <p className="mt-2 text-sm text-red-600 font-medium">{errors.address.message}</p>
                            )}
                        </div>

                        {/* City and State */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="city" className="block text-sm font-bold text-gray-800 mb-3">
                                    City *
                                </label>
                                <input
                                    type="text"
                                    id="city"
                                    {...register('city', {
                                        required: 'City is required',
                                        minLength: {
                                            value: 2,
                                            message: 'City must be at least 2 characters',
                                        },
                                    })}
                                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 placeholder-gray-500"
                                    placeholder="Enter city"
                                />
                                {errors.city && (
                                    <p className="mt-2 text-sm text-red-600 font-medium">{errors.city.message}</p>
                                )}
                            </div>

                            <div>
                                <label htmlFor="state" className="block text-sm font-bold text-gray-800 mb-3">
                                    State *
                                </label>
                                <input
                                    type="text"
                                    id="state"
                                    {...register('state', {
                                        required: 'State is required',
                                        minLength: {
                                            value: 2,
                                            message: 'State must be at least 2 characters',
                                        },
                                    })}
                                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 placeholder-gray-500"
                                    placeholder="Enter state"
                                />
                                {errors.state && (
                                    <p className="mt-2 text-sm text-red-600 font-medium">{errors.state.message}</p>
                                )}
                            </div>
                        </div>

                        {/* Contact */}
                        <div>
                            <label htmlFor="contact" className="block text-sm font-bold text-gray-800 mb-3">
                                Contact Number *
                            </label>
                            <input
                                type="tel"
                                id="contact"
                                {...register('contact', {
                                    required: 'Contact number is required',
                                    pattern: {
                                        value: /^[0-9]{10}$/,
                                        message: 'Contact number must be 10 digits',
                                    },
                                })}
                                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 placeholder-gray-500"
                                placeholder="Enter 10-digit contact number"
                            />
                            {errors.contact && (
                                <p className="mt-2 text-sm text-red-600 font-medium">{errors.contact.message}</p>
                            )}
                        </div>

                        {/* Email */}
                        <div>
                            <label htmlFor="email_id" className="block text-sm font-bold text-gray-800 mb-3">
                                Email Address *
                            </label>
                            <input
                                type="email"
                                id="email_id"
                                {...register('email_id', {
                                    required: 'Email is required',
                                    pattern: {
                                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                        message: 'Invalid email address',
                                    },
                                })}
                                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 placeholder-gray-500"
                                placeholder="Enter email address"
                            />
                            {errors.email_id && (
                                <p className="mt-2 text-sm text-red-600 font-medium">{errors.email_id.message}</p>
                            )}
                        </div>

                        {/* Image Upload */}
                        <div>
                            <label htmlFor="image" className="block text-sm font-bold text-gray-800 mb-3">
                                School Image
                            </label>
                            <input
                                type="file"
                                id="image"
                                accept="image/*"
                                {...register('image')}
                                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                            />
                            <p className="mt-2 text-sm text-gray-600 font-medium">📷 Upload an image of the school (optional)</p>
                        </div>

                        {/* Submit Button */}
                        <div>
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full flex justify-center py-4 px-6 border border-transparent rounded-lg shadow-lg text-lg font-bold text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transform transition-all duration-200 hover:scale-105"
                            >
                                {isSubmitting ? (
                                    <div className="flex items-center">
                                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Adding School...
                                    </div>
                                ) : (
                                    'Add School'
                                )}
                            </button>
                        </div>

                        {/* Navigation Links */}
                        <div className="flex justify-center space-x-6 pt-6 border-t-2 border-gray-100">
                            <button
                                type="button"
                                onClick={() => router.push('/')}
                                className="flex items-center px-6 py-3 text-blue-600 hover:text-blue-800 font-bold text-lg transition-all duration-200 transform hover:scale-105"
                            >
                                🏠 Home
                            </button>
                            <span className="text-gray-300 text-2xl">|</span>
                            <button
                                type="button"
                                onClick={() => router.push('/showSchools')}
                                className="flex items-center px-6 py-3 text-blue-600 hover:text-blue-800 font-bold text-lg transition-all duration-200 transform hover:scale-105"
                            >
                                📋 View Schools
                            </button>
                        </div>

                        {/* Submit Message */}
                        {submitMessage && (
                            <div className={`text-center p-4 rounded-xl font-bold text-lg ${submitMessage.includes('Error')
                                    ? 'bg-red-100 text-red-800 border-2 border-red-200'
                                    : 'bg-green-100 text-green-800 border-2 border-green-200'
                                }`}>
                                {submitMessage.includes('Error') ? '❌ ' : '✅ '}
                                {submitMessage}
                            </div>
                        )}
                    </form>
                </div>
            </div>
        </div>
    );
}
