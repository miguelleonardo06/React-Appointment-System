import { Link } from "@tanstack/react-router";
import {
  Form,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
  FormField,
} from "@/components/ui/form";
import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "../ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const provinceList = ["manila", "bulacan", "laguna"] as const;
const municipalityList = [
  "tondo",
  "quezon city",
  "makati",
  "san miguel",
  "san ildefonso",
  "sta rosa",
  "pansol",
] as const;
const barangayList = [
  "Herbosa",
  "Velasquez",
  "Del Monte",
  "Commonwealth",
  "Bangkal",
  "Carmona",
  "La Paz",
  "Salangan",
  "Camias",
  "Bulak",
  "San Juan",
  "Santa Rosa 1",
  "Santa Rosa 2",
  "Pansol 1",
  "Pansol 2",
] as const;

const locationApi = {
  manila: {
    tondo: ["Herbosa", "Velasquez"],
    "quezon city": ["Del Monte", "Commonwealth"],
    makati: ["Bangkal", "Carmona", "La Paz"],
  },
  bulacan: {
    "san miguel": ["Salangan", "Camias"],
    "san ildefonso": ["Bulak", "San Juan"],
  },
  laguna: {
    "sta rosa": ["Santa Rosa 1", "Santa Rosa 2"],
    pansol: ["Pansol 1", "Pansol 2"],
  },
} as const;

const addressSchema = z.object({
  province: z.enum(provinceList),
  municipality: z.enum(municipalityList),
  barangay: z.enum(barangayList),
});

const signupSchema = z
  .object({
    email: z.string().min(1, "Please enter your email."),
    password: z
      .string()
      .min(8, "Please enter a valid password, 8 or more characters."),
    confirm_password: z
      .string()
      .min(8, "Please enter a valid password, 8 or more characters."),
    phoneNumber: z
      .string()
      .max(11, "Please enter a valid phone number")
      .min(10, "Please enter a valid phone number"),
    birthDate: z.coerce.date(),
    sex: z.enum(["Male", "Female"]),
    address: addressSchema,
  })
  .refine((data) => data.password === data.confirm_password, {
    message: "Password does not match",
    path: ["confirm_password"],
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

  const provinces = Object.keys(locationApi);
  const [selectedProvince, setSelectedProvince] = useState<string>();
  const [municipalities, setMunicipalities] = useState<string[]>([]);
  const [selectedMunicipal, setSelectedMunicapal] = useState<string>();
  const [barangays, setBarangays] = useState<string[]>();

  function handleMunicipalChange(value: string) {
    setSelectedMunicapal(value);
    form.resetField("address.barangay");
  }
  console.log(form.getValues());

  useEffect(() => {
    if (selectedProvince && selectedMunicipal) {
      try {
        const barangayData = (locationApi as any)[selectedProvince]?.[
          selectedMunicipal
        ];
        setBarangays(barangayData || []);
      } catch (error) {
        console.error("Error fetching barangays:", error);
        setBarangays([]);
      }
    } else {
      setBarangays([]);
    }
  }, [selectedProvince, selectedMunicipal]);

  function handleProvinceChange(value: string) {
    setSelectedProvince(value);
    setSelectedMunicapal(undefined);
    form.resetField("address.municipality");
  }

  useEffect(() => {
    if (selectedProvince) {
      setMunicipalities(
        Object.keys(locationApi[selectedProvince as keyof typeof locationApi])
      );
    }
  }, [selectedProvince]);

  function submitForm(credentials: z.infer<typeof signupSchema>) {
    console.log(credentials);
  }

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
        <form onSubmit={form.handleSubmit(submitForm)} className="my-4">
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
                    autoComplete="off"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="flex gap-2">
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
          </div>
          <FormField
            control={form.control}
            name="phoneNumber"
            render={({ field }) => (
              <FormItem className="space-y-0">
                <FormLabel>Phone number</FormLabel>
                <FormControl>
                  <Input type="number" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="flex gap-4">
            <FormField
              control={form.control}
              name="birthDate"
              render={({ field }) => (
                <FormItem className="space-y-0">
                  <FormLabel>Birth date</FormLabel>
                  <FormControl>
                    <Input
                      onChange={(e) => field.onChange(new Date(e.target.value))}
                      type="date"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="sex"
              render={({ field }) => (
                <FormItem className="space-y-0">
                  <FormLabel>Sex</FormLabel>
                  <FormControl>
                    <div className="flex items-center gap-2">
                      <label className="flex items-center space-x-2">
                        <input
                          type="radio"
                          value="Male"
                          checked={field.value === "Male"}
                          onChange={field.onChange}
                        />
                        <span>Male</span>
                      </label>
                      <label className="flex items-center space-x-2">
                        <input
                          type="radio"
                          value="Female"
                          checked={field.value === "Female"}
                          onChange={field.onChange}
                        />
                        <span>Female</span>
                      </label>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <div className="flex gap-2">
            <FormField
              control={form.control}
              name="address.province"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>City/Province</FormLabel>
                  <FormControl>
                    <Select
                      onValueChange={(value) => {
                        field.onChange(value);
                        handleProvinceChange(value);
                      }}
                      value={field.value}
                    >
                      <SelectTrigger className="min-w-32">
                        <SelectValue placeholder="Province/City" />
                      </SelectTrigger>
                      <SelectContent>
                        {provinces.map((item) => (
                          <SelectItem key={item} value={item}>
                            {item}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="address.municipality"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Municipality</FormLabel>
                  <FormControl>
                    <Select
                      onValueChange={(value) => {
                        field.onChange(value);
                        handleMunicipalChange(value);
                      }}
                      value={field.value}
                    >
                      <SelectTrigger className="min-w-32">
                        <SelectValue placeholder="Municipality" />
                      </SelectTrigger>
                      <SelectContent>
                        {municipalities.map((item) => (
                          <SelectItem key={item} value={item}>
                            {item}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="address.barangay"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Barangay</FormLabel>
                  <FormControl>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <SelectTrigger className="min-w-32">
                        <SelectValue placeholder="Barangay" />
                      </SelectTrigger>
                      <SelectContent>
                        {barangays?.map((item) => (
                          <SelectItem key={item} value={item}>
                            {item}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormControl>
                </FormItem>
              )}
            />
          </div>
          <Button type="submit" className="mt-6 w-full">
            Signup
          </Button>
          <Button variant="ghost" className="mt-6 w-full" asChild>
            <Link to="/login">Already have an account</Link>
          </Button>
        </form>
      </Form>
    </Card>
  );
}
