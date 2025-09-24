// types.ts
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';

export type MenuItem = {
    dishName: string;
    description: string;
    course: string;
    price: number;
};

export type RootStackParamList = {
    Home: undefined;
    ManageMenu: undefined;
    GuestFilter: undefined;
};

// Navigation prop types
export type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Home'>;
export type ManageMenuScreenNavigationProp = StackNavigationProp<RootStackParamList, 'ManageMenu'>;
export type GuestFilterScreenNavigationProp = StackNavigationProp<RootStackParamList, 'GuestFilter'>;

// Screen prop types
export type HomeScreenProps = {
    navigation: HomeScreenNavigationProp;
    menuItems: MenuItem[];
    setMenuItems: React.Dispatch<React.SetStateAction<MenuItem[]>>;
};

export type ManageMenuScreenProps = {
    navigation: ManageMenuScreenNavigationProp;
    menuItems: MenuItem[];
    setMenuItems: React.Dispatch<React.SetStateAction<MenuItem[]>>;
};

export type GuestFilterScreenProps = {
    navigation: GuestFilterScreenNavigationProp;
    menuItems: MenuItem[];
};
