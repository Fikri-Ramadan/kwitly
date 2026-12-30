export type FormState =
  | {
    inputs?: {
      name?: string;
      company?: string;
      email?: string;
      password?: string;
    };
    errors?: {
      name?: string[];
      company?: string[];
      email?: string[];
      password?: string[];
      confirmPassword?: string[];
      message?: string;
    };
    message?: string;
    success?: boolean;
    seconds?: number;
  }
  | undefined;

export interface UserAvatarProps {
  name?: string | null;
  email?: string | null;
  src?: string | null;
  className?: string;
  fallbackClassName?: string;
}

export interface InvoiceDraft {
  issueDate: Date;
  dueDate: Date;
  clientDetails?: ClientDetails | null;
  myClients: ClientDetails[];
  myProducts: CategoryDetails[];
  items?: ProductItem[] | null;
  taxDetails: TaxDetails;
  recurringDetails?: {
    frequency: string;
    anchorDay: number;
    endDate: Date;
  } | null;
  actions: {
    setIssueDate: (newIssueDate: Date) => void;
    setDueDate: (newDueDate: Date) => void;
    setClient: (client: ClientDetails) => void;
    setDefaultClient: (client: ClientDetails) => void;
    setMyClients: (clients: ClientDetails[]) => void;
    setMyProducts: (products: CategoryDetails[]) => void;
    setItems: (items: ProductItem[]) => void;
    updateItem: (item: ProductItem) => void;
    removeItem: (itemId: string) => void;
    setTaxDetails: (taxDetails: TaxDetails) => void;
  };
}

export interface ClientDetails {
  id: string;
  name: string;
  email: string;
  paymentTermDays: number;
  paymentMethod?: string;
  phone?: string;
  address?: string;
}

export interface CategoryDetails {
  id: string;
  name: string;
  products: ProductDetails[]
}

export interface ProductDetails {
  id: string;
  name: string;
  price: number;
  description?: string;
}

export interface ProductItem extends ProductDetails {
  itemId: string;
  qty: number;
}

export interface TaxDetails {
  percent: number;
  paymentTerms: string;
  note: string;
}