import { call } from "../lib/firebase";

export const getAccounts   = ()             => call("getAccounts")();
export const createAccount = (data)         => call("createAccount")(data);
export const deleteAccount = (uid)          => call("deleteAccount")({ uid });
export const setUserRole   = (targetUid, newRole) => call("setUserRole")({ targetUid, newRole });

export const getProfessorStudents = (professorUid) => call("getProfessorStudents")({ professorUid });

export const seedData = (force = false) => call("seedData")({ force });
