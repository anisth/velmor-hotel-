import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ApiService from '../../service/ApiService';

const AddRoomPage = () => {
    const navigate = useNavigate();
    const [roomDetails, setRoomDetails] = useState({
        roomType: '',
        roomPrice: '',
        roomDescription: '',
    });
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [roomTypes, setRoomTypes] = useState([]);
    const [newRoomType, setNewRoomType] = useState(false);
    const [loading, setLoading] = useState(false);

    // DEBUG: Vérifier que le composant se monte
    useEffect(() => {
        console.log('🎯 AddRoomPage COMPONENT MOUNTED');
        console.log('🔑 Token exists:', !!localStorage.getItem('token'));
        console.log('👑 Role:', localStorage.getItem('role'));
        console.log('👑 Is Admin:', ApiService.isAdmin());
    }, []);

    useEffect(() => {
        const fetchRoomTypes = async () => {
            try {
                console.log('🔄 Fetching room types...');
                const response = await ApiService.getRoomTypes();
                console.log('✅ Room types response:', response);
                
                const types = response || [];
                setRoomTypes(types);
                console.log('📋 Room types set:', types);
            } catch (error) {
                console.error('❌ Error fetching room types:', error);
                setError('Failed to load room types: ' + error.message);
            }
        };
        fetchRoomTypes();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        console.log(`📝 Field changed: ${name} = ${value}`);
        setRoomDetails(prevState => ({
            ...prevState,
            [name]: value,
        }));
    };

    const handleRoomTypeChange = (e) => {
        console.log('🏠 Room type change:', e.target.value);
        if (e.target.value === 'new') {
            setNewRoomType(true);
            setRoomDetails(prevState => ({ ...prevState, roomType: '' }));
        } else {
            setNewRoomType(false);
            setRoomDetails(prevState => ({ ...prevState, roomType: e.target.value }));
        }
    };

    const handleFileChange = (e) => {
        console.log('📁 File input changed');
        const selectedFile = e.target.files[0];
        console.log('📄 Selected file:', selectedFile);
        
        if (selectedFile) {
            if (!selectedFile.type.startsWith('image/')) {
                setError('Please select an image file (JPEG, PNG, JPG)');
                return;
            }
            
            if (selectedFile.size > 5 * 1024 * 1024) {
                setError('Image size should be less than 5MB');
                return;
            }
            
            setFile(selectedFile);
            setPreview(URL.createObjectURL(selectedFile));
            setError('');
            console.log('✅ File accepted');
        } else {
            setFile(null);
            setPreview(null);
            console.log('❌ No file selected');
        }
    };

    // DEBUG: Vérifier que la fonction est appelée
    const handleButtonClick = () => {
        console.log('🎯 ADD ROOM BUTTON CLICKED!');
        console.log('📊 Current state:', {
            roomDetails,
            file: file ? file.name : 'No file',
            preview: !!preview,
            loading,
            error,
            success
        });
        addRoom();
    };

    const addRoom = async () => {
        console.log('=== 🚀 DÉBUT ADD ROOM FUNCTION ===');
        
        // Validation
        if (!roomDetails.roomType.trim()) {
            console.log('❌ Validation failed: Room type required');
            setError('Room type is required');
            return;
        }

        if (!roomDetails.roomPrice || isNaN(roomDetails.roomPrice) || parseFloat(roomDetails.roomPrice) <= 0) {
            console.log('❌ Validation failed: Invalid price');
            setError('Please enter a valid room price');
            return;
        }

        if (!roomDetails.roomDescription.trim()) {
            console.log('❌ Validation failed: Description required');
            setError('Room description is required');
            return;
        }

        if (!file) {
            console.log('❌ Validation failed: No file');
            setError('Please select a room photo');
            return;
        }

        // Vérifier l'authentification
        if (!ApiService.isAuthenticated()) {
            console.log('❌ Auth failed: Not authenticated');
            setError('You must be logged in to add rooms');
            return;
        }

        if (!ApiService.isAdmin()) {
            console.log('❌ Auth failed: Not admin');
            setError('Admin privileges required to add rooms');
            return;
        }

        console.log('✅ All validations passed');

        if (!window.confirm('Are you sure you want to add this room?')) {
            console.log('❌ User cancelled');
            return;
        }

        setLoading(true);
        setError('');
        setSuccess('');

        try {
            const formData = new FormData();
            formData.append('roomType', roomDetails.roomType.trim());
            formData.append('roomPrice', roomDetails.roomPrice);
            formData.append('roomDescription ', roomDetails.roomDescription.trim());
            formData.append('photo', file);

            // DEBUG: Vérifier le FormData
            console.log('📤 FormData contents:');
            for (let [key, value] of formData.entries()) {
                console.log(`  ${key}:`, value);
            }

            console.log('🔄 Calling ApiService.addRoom...');
            
            const result = await ApiService.addRoom(formData);
            console.log('✅ API Response:', result);
            
            if (result.statusCode === 200 || result.success || result.room) {
                console.log('🎉 Room added successfully!');
                setSuccess('Room added successfully!');
                
                // Reset form
                setRoomDetails({
                    roomType: '',
                    roomPrice: '',
                    roomDescription: '',
                });
                setFile(null);
                setPreview(null);
                setNewRoomType(false);
                
                setTimeout(() => {
                    navigate('/admin/manage-rooms');
                }, 2000);
            } else {
                throw new Error(result.message || 'Failed to add room');
            }
        } catch (error) {
            console.error('❌ Add room error:', error);
            console.error('❌ Error details:', {
                message: error.message,
                response: error.response,
                stack: error.stack
            });
            
            let errorMessage = 'Failed to add room. Please try again.';
            
            if (error.response?.data?.message) {
                errorMessage = error.response.data.message;
            } else if (error.message) {
                errorMessage = error.message;
            }
            
            setError(errorMessage);
        } finally {
            setLoading(false);
            console.log('=== ✅ FIN ADD ROOM FUNCTION ===');
        }
    };

    const handleCancel = () => {
        console.log('❌ Cancel button clicked');
        if (window.confirm('Are you sure you want to cancel? All unsaved changes will be lost.')) {
            navigate('/admin/manage-rooms');
        }
    };

    // DEBUG: Vérifier le rendu
    console.log('🔄 AddRoomPage RENDER - State:', {
        roomDetails,
        file: file ? file.name : 'No file',
        loading,
        error,
        success
    });

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-3xl mx-auto px-4">
                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Add New Room</h1>
                    <p className="text-gray-600">Create a new room listing for your hotel</p>
                </div>

                {/* Messages */}
                {error && (
                    <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
                        <div className="flex justify-between items-center">
                            <span>🚨 {error}</span>
                            <button 
                                onClick={() => setError('')}
                                className="text-red-800 font-bold text-lg hover:text-red-900"
                            >
                                ×
                            </button>
                        </div>
                    </div>
                )}

                {success && (
                    <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
                        <div className="flex justify-between items-center">
                            <span>✅ {success}</span>
                            <button 
                                onClick={() => setSuccess('')}
                                className="text-green-800 font-bold text-lg hover:text-green-900"
                            >
                                ×
                            </button>
                        </div>
                    </div>
                )}

                {/* Form */}
                <div className="bg-white rounded-lg shadow-md p-6">
                    <div className="space-y-6">
                        {/* Photo Upload Section */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-3">
                                Room Photo *
                            </label>
                            <div className="flex flex-col items-start space-y-4">
                                {preview ? (
                                    <div className="relative">
                                        <img
                                            src={preview}
                                            alt="Room Preview"
                                            className="w-64 h-48 object-cover rounded-lg border-2 border-gray-300"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setFile(null);
                                                setPreview(null);
                                                console.log('🗑️ Image removed');
                                            }}
                                            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm hover:bg-red-600"
                                        >
                                            ×
                                        </button>
                                    </div>
                                ) : (
                                    <div className="w-64 h-48 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center bg-gray-50">
                                        <span className="text-gray-500">No image selected</span>
                                    </div>
                                )}
                                
                                <div className="flex flex-col space-y-2">
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleFileChange}
                                        className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                                        id="fileInput"
                                    />
                                    <p className="text-xs text-gray-500">
                                        Supported formats: JPEG, PNG, JPG, WEBP. Max size: 5MB
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Room Type */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Room Type *
                            </label>
                            <select
                                value={newRoomType ? 'new' : roomDetails.roomType}
                                onChange={handleRoomTypeChange}
                                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            >
                                <option value="">Select a room type</option>
                                {roomTypes.map((type, index) => (
                                    <option key={index} value={type}>
                                        {type}
                                    </option>
                                ))}
                                <option value="new">+ Add New Room Type</option>
                            </select>
                            
                            {newRoomType && (
                                <input
                                    type="text"
                                    name="roomType"
                                    placeholder="Enter new room type (e.g., Deluxe Suite, Family Room)"
                                    value={roomDetails.roomType}
                                    onChange={handleChange}
                                    className="mt-2 w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                />
                            )}
                        </div>

                        {/* Room Price */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Room Price ($) *
                            </label>
                            <div className="relative">
                                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                                    $
                                </span>
                                <input
                                    type="number"
                                    name="roomPrice"
                                    value={roomDetails.roomPrice}
                                    onChange={handleChange}
                                    min="1"
                                    step="0.01"
                                    className="w-full border border-gray-300 rounded-lg pl-8 pr-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="0.00"
                                />
                            </div>
                        </div>

                        {/* Room Description */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Room Description *
                            </label>
                            <textarea
                                name="roomDescription"
                                value={roomDetails.roomDescription}
                                onChange={handleChange}
                                rows="5"
                                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                placeholder="Describe the room features, amenities, bed size, view, etc..."
                            ></textarea>
                            <p className="text-xs text-gray-500 mt-1">
                                {roomDetails.roomDescription.length}/500 characters
                            </p>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-4 pt-4">
                            <button
                                onClick={handleCancel}
                                disabled={loading}
                                className="flex-1 bg-gray-500 text-white py-3 px-4 rounded-lg hover:bg-gray-600 transition font-semibold disabled:opacity-50"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleButtonClick}  // CHANGÉ ICI - utilise handleButtonClick
                                disabled={loading}
                                className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {loading ? (
                                    <span className="flex items-center justify-center">
                                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Adding Room...
                                    </span>
                                ) : (
                                    'Add Room'
                                )}
                            </button>
                        </div>

                        {/* Debug Info (visible seulement en développement) */}
                        {process.env.NODE_ENV === 'development' && (
                            <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                                <h3 className="font-semibold text-yellow-800 mb-2">Debug Info:</h3>
                                <pre className="text-xs text-yellow-700">
                                    {JSON.stringify({
                                        roomType: roomDetails.roomType,
                                        roomPrice: roomDetails.roomPrice,
                                        hasDescription: !!roomDetails.roomDescription,
                                        hasFile: !!file,
                                        isAuthenticated: ApiService.isAuthenticated(),
                                        isAdmin: ApiService.isAdmin(),
                                        loading
                                    }, null, 2)}
                                </pre>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AddRoomPage;