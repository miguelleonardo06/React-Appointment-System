import { Link } from "@tanstack/react-router";
import {
  Form,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
  FormField,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "../ui/button";

const signupSchema = z.object({
  email: z.string().min(1, "Please enter your email."),
  password: z
    .string()
    .min(8, "Please enter a valid password, 8 or more characters."),
  confirm_password: z
    .string()
    .min(8, "Please enter a valid password, 8 or more characters."),
});
export function SignupForm() {
  const form = useForm({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      email: "",
      password: "",
      confirm_password: "",
    },
  });

  return (
    <Card className="p-8 min-w-96">
      <div className="flex flex-col space-y-2">
        <CardTitle>Sign up</CardTitle>
        <CardDescription>
          Enter your credentials to continue <br />
          registrating your account.
        </CardDescription>
      </div>
      <Form {...form}>
        <form className="my-4">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input
                    type="email"
                    placeholder="example@gmail.com"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem className="space-y-0">
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <Input type="password" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="confirm_password"
            render={({ field }) => (
              <FormItem className="space-y-0">
                <FormLabel>Confirm password</FormLabel>
                <FormControl>
                  <Input type="password" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button className="mt-6 w-full">Signup</Button>
          <Button variant="ghost" className="mt-6 w-full" asChild>
            <Link to="/login">Already have an account</Link>
          </Button>
        </form>
      </Form>
    </Card>
  );
}
