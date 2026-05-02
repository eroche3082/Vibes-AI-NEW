import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { MUSIC_GENRES } from "@/lib/constants";

const ProfileSettings = () => {
  const toast = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    displayName: "Guest User",
    email: "guest@example.com",
    bio: "I love electronic dance music and attending festivals around the world.",
    profileImage: "",
    favoriteGenres: ["EDM", "Techno", "House"]
  });
  
  const handleSaveProfile = () => {
    setIsEditing(false);
    toast("Profile updated successfully", {
      variant: "success",
    });
  };
  
  const handleGenreToggle = (genre: string) => {
    if (profileData.favoriteGenres.includes(genre)) {
      setProfileData({
        ...profileData,
        favoriteGenres: profileData.favoriteGenres.filter(g => g !== genre)
      });
    } else {
      setProfileData({
        ...profileData,
        favoriteGenres: [...profileData.favoriteGenres, genre]
      });
    }
  };
  
  return (
    <div className="space-y-6">
      <Card className="glass-card border-transparent">
        <CardHeader>
          <CardTitle className="text-white">Profile Information</CardTitle>
          <CardDescription className="text-gray-300">
            Update your personal information and preferences
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="md:w-1/3 flex flex-col items-center">
                <div className="w-28 h-28 rounded-full bg-app-dark-light mb-4 overflow-hidden flex items-center justify-center">
                  {profileData.profileImage ? (
                    <img src={profileData.profileImage} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    <i className="ri-user-line text-5xl text-magenta/70"></i>
                  )}
                </div>
                
                {isEditing && (
                  <Button className="bg-app-dark-light hover:bg-app-dark-lighter border border-magenta/30 text-white">
                    <i className="ri-upload-line mr-2"></i>
                    Upload Photo
                  </Button>
                )}
              </div>
              
              <div className="md:w-2/3 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">Display Name</label>
                    {isEditing ? (
                      <Input 
                        value={profileData.displayName}
                        onChange={(e) => setProfileData({...profileData, displayName: e.target.value})}
                        className="bg-app-dark-light border-gray-700 text-white"
                      />
                    ) : (
                      <p className="text-white bg-app-dark-light rounded-md p-2.5">{profileData.displayName}</p>
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">Email</label>
                    {isEditing ? (
                      <Input 
                        value={profileData.email}
                        onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                        className="bg-app-dark-light border-gray-700 text-white"
                      />
                    ) : (
                      <p className="text-white bg-app-dark-light rounded-md p-2.5">{profileData.email}</p>
                    )}
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Bio</label>
                  {isEditing ? (
                    <Textarea 
                      value={profileData.bio}
                      onChange={(e) => setProfileData({...profileData, bio: e.target.value})}
                      className="bg-app-dark-light border-gray-700 text-white resize-none"
                      rows={3}
                    />
                  ) : (
                    <p className="text-white bg-app-dark-light rounded-md p-2.5 min-h-20">{profileData.bio}</p>
                  )}
                </div>
              </div>
            </div>
            
            <div className="flex justify-end space-x-3">
              {isEditing ? (
                <>
                  <Button 
                    variant="outline" 
                    className="border-gray-700 text-white"
                    onClick={() => setIsEditing(false)}
                  >
                    Cancel
                  </Button>
                  <Button 
                    className="bg-magenta hover:bg-magenta-light text-white"
                    onClick={handleSaveProfile}
                  >
                    Save Changes
                  </Button>
                </>
              ) : (
                <Button 
                  className="bg-app-dark-light hover:bg-app-dark-lighter border border-magenta/30 text-white"
                  onClick={() => setIsEditing(true)}
                >
                  <i className="ri-edit-line mr-2"></i>
                  Edit Profile
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Card className="glass-card border-transparent">
        <CardHeader>
          <CardTitle className="text-white">Music Preferences</CardTitle>
          <CardDescription className="text-gray-300">
            Select your favorite music genres to get better recommendations
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2 mb-6">
            {MUSIC_GENRES.map(genre => (
              <Button
                key={genre}
                variant={profileData.favoriteGenres.includes(genre) ? "default" : "outline"}
                className={profileData.favoriteGenres.includes(genre) 
                  ? "bg-magenta hover:bg-magenta-light text-white" 
                  : "border-gray-700 text-gray-300 hover:text-white"}
                onClick={() => handleGenreToggle(genre)}
              >
                {genre}
              </Button>
            ))}
          </div>
          
          <div className="flex justify-end">
            <Button 
              className="bg-app-dark-light hover:bg-app-dark-lighter border border-magenta/30 text-white"
              onClick={() => {
                toast("Music preferences saved", {
                  variant: "success",
                });
              }}
            >
              Save Preferences
            </Button>
          </div>
        </CardContent>
      </Card>
      
      <Card className="glass-card border-transparent bg-app-dark-light/50">
        <CardHeader>
          <CardTitle className="text-white">Account Security</CardTitle>
          <CardDescription className="text-gray-300">
            Manage your account password and security preferences
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-4">
            <Button 
              className="bg-app-dark hover:bg-app-dark-lighter border border-gray-700 text-white justify-start"
            >
              <i className="ri-lock-password-line mr-2"></i>
              Change Password
            </Button>
            
            <Button 
              className="bg-app-dark hover:bg-app-dark-lighter border border-gray-700 text-white justify-start"
            >
              <i className="ri-shield-line mr-2"></i>
              Privacy Settings
            </Button>
            
            <Button 
              className="bg-app-dark hover:bg-app-dark-lighter border border-gray-700 text-white justify-start"
            >
              <i className="ri-notification-4-line mr-2"></i>
              Notification Preferences
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProfileSettings;
