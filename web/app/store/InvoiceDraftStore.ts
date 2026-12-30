import { InvoiceDraft } from "@/lib/types";
import { calculateDueDate, formatPaymentTerm } from "@/lib/utils";
import { create } from "zustand";

const useStore = create<InvoiceDraft>((set, get) => ({
  issueDate: new Date(),
  dueDate: new Date(),
  myClients: [],
  myProducts: [],
  taxDetails: {
    percent: 11,
    paymentTerms: '',
    note: 'Terimakasih atas kerjasama'
  },
  actions: {
    setIssueDate: (newIssueDate) => {
      set((state) => {
        const termDays = state.clientDetails?.paymentTermDays ?? 0;
        return {
          ...state,
          issueDate: newIssueDate,
          dueDate: calculateDueDate(newIssueDate, termDays)
        };
      });
    },
    setDueDate: (newDueDate) => {
      set((state) => ({
        dueDate: newDueDate <= state.issueDate ? state.dueDate : newDueDate
      }));
    },
    setClient: (client) => {
      set((state) => ({
        clientDetails: client,
        dueDate: calculateDueDate(state.issueDate, client.paymentTermDays)
      }));
    },
    setMyClients: (clients) => {
      set(() => ({
        myClients: clients
      }));
    },
    setMyProducts: (products) => {
      set(() => ({
        myProducts: products
      }));
    },
    setDefaultClient: (client) => {
      set((state) => ({
        ...state,
        clientDetails: client,
        dueDate: calculateDueDate(state.issueDate, client.paymentTermDays),
        taxDetails: {
          ...state.taxDetails,
          paymentTerms: formatPaymentTerm(client),
        }
      }));
    },
    setItems: (items) => {
      set(() => ({
        items: [...items]
      }));
    },
    updateItem: (item) => {
      set((state) => ({
        items: state.items?.map((i) => {
          if (i.itemId === item.itemId) {
            return item;
          } else {
            return i;
          }
        })
      }));
    },
    removeItem: (itemId) => {
      set((state) => ({
        items: state.items?.filter((i) => i.itemId != itemId)
      }));
    },
    setTaxDetails: (taxDetails) => {
      set(() => ({
        taxDetails: taxDetails
      }));
    }
  }
}));

export const useInvoiceDraft = useStore;