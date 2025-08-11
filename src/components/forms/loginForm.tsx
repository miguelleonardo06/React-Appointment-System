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
import {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Button } from "../ui/button";
const loginSchema = z.object({
  email: z.string().min(1, "Please enter your email."),
  password: z
    .string()
    .min(8, "Please enter a valid password, 8 or more characters."),
});
export function LoginForm() {
  const form = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  return (
    <Card className="p-8 min-w-96">
      <div className="flex items-center justify-between">
        <div className="flex flex-col space-y-2">
          <CardTitle>Login to your account</CardTitle>
          <CardDescription>
            Enter your email below to login <br /> to your account
          </CardDescription>
        </div>
        <Button className="text-[0.9rem]" variant="link" asChild>
          <Link to="/signup">Sign up</Link>
        </Button>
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
                <div className="flex justify-between items-center">
                  <FormLabel>Password</FormLabel>
                  <Button variant="link" asChild>
                    <Link to="/login">Forgot password?</Link>
                  </Button>
                </div>
                <FormControl>
                  <Input type="password" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button className="mt-6 w-full">Login</Button>
        </form>
      </Form>
    </Card>
  );
}
