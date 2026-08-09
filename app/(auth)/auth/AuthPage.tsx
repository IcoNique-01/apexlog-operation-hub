"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";
import { useEffect, useState } from "react";

const AuthPage = () => {
  const [pc, setPC] = useState(false);

  useEffect(() => {
    if (window.innerWidth < 1024) {
      setPC(false);
    } else {
      setPC(true);
    }
  }, []);

  return (
    <>
      {pc ? (
        <Tabs defaultValue="login" className="w-fit items-center ">
          <TabsList className="grid grid-cols-2 w-full dark:bg-slate-800 ">
            <TabsTrigger className="dark:bg-slate-900 " value="login">
              Log In
            </TabsTrigger>
            <TabsTrigger className="dark:bg-slate-900 " value="signUp">
              Sign Up
            </TabsTrigger>
          </TabsList>
          <TabsContent value="login">
            <LoginForm />
          </TabsContent>
          <TabsContent value="signUp">
            <RegisterForm />
          </TabsContent>
        </Tabs>
      ) : (
        <div className="w-full text-center text-2xl font-bold">
          Only available on PC
        </div>
      )}
    </>
  );
};

export default AuthPage;
