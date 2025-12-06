import { ScrollView } from '@/components';
import React from 'react';
import ProfileSection from './components/ProfileSection';
import MenuList from './components/MenuList';

const ProfileScreen = () => {
  return (
    <ScrollView>
      <ProfileSection />
      <MenuList />
    </ScrollView>
  );
};

export default ProfileScreen;
