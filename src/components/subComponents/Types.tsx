export interface UserProps {
    id: string;
    index: number;
  organization: string;
  username: string;
  email: string;
  phoneNumber: string;
  dateJoined: string;
  status: string;
  name?: string;
  isActive?: boolean;
  BVN: number;
  tier: number;
  accountBalance: number;
  accountNumber: number;
  bankName: string;
  age: number;
  gender: string;
  address: string;
  personal: {
    maritalStatus: string;
    children: string;
    typeOfResidence: string;
  };
  employment: {
    levelOfEducation: string;
    employmentStatus: string;
    sectorOfEmployment: string;
    durationOfEmployment: number;
    officeEmail: string;
    monthlyIncome: string;
    loanRepayment: number;
  };
  socials: {
    twitter: string;
    facebook: string;
    instagram: string;
  };
  guarantors: Array<{
    fullName: string;
    phoneNumber: string;
    email: string;
    relationship: string;
  }>;
}

export interface FilterValuesProps {
  organization: string;
  username: string;
  email: string;
  dateJoined: string;
  phoneNumber: string;
  status: string;
}

export interface UserFilterModelProps {
  isOpen: boolean;
  onClose: () => void;
  filters: FilterValuesProps;
  setFilters: React.Dispatch<React.SetStateAction<FilterValuesProps>>;
  onApply: () => void;
  organizations: string[];
  handleReset: () => void;
}
export interface UserDetailProps {
  user: UserProps;
  onBack: () => void;
}