import { createContext } from "react";

export const KeyValueListContext = createContext<{ divided: boolean }>({
    divided: true,
});
