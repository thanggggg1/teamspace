import { useZustand } from "@true/core";
import { IAppUser, ISysconfig } from "@/store/config/types";

export const [useSystemConfig, getSystemConfig, syncSystemConfig] = useZustand<ISysconfig|{}>({})
export const [useAppUser, getAppUser, syncAppUser] = useZustand<IAppUser|{}>({})
