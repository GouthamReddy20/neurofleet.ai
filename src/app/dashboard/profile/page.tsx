'use client';

import { useAuth } from '@/lib/auth';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { getInitials, cn } from '@/lib/utils';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useToast } from '@/hooks/use-toast';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { addAlert } from '@/lib/alert-manager';

const profileSchema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters.'),
});

const passwordSchema = z.object({
    currentPassword: z.string().min(1, 'Current password is required.'),
    newPassword: z.string().min(6, 'New password must be at least 6 characters.'),
    confirmPassword: z.string(),
}).refine(data => data.newPassword === data.confirmPassword, {
    message: "New passwords don't match",
    path: ["confirmPassword"],
});

type ProfileFormValues = z.infer<typeof profileSchema>;
type PasswordFormValues = z.infer<typeof passwordSchema>;

const availableAvatars = [
    'https://picsum.photos/seed/1/200',
    'https://picsum.photos/seed/2/200',
    'https://picsum.photos/seed/3/200',
    'https://picsum.photos/seed/4/200',
    'https://picsum.photos/seed/5/200',
    'https://picsum.photos/seed/6/200',
    'https://picsum.photos/seed/7/200',
    'https://picsum.photos/seed/8/200',
];

export default function ProfilePage() {
    const { user, updateUser } = useAuth();
    const { toast } = useToast();

    const profileForm = useForm<ProfileFormValues>({
        resolver: zodResolver(profileSchema),
        defaultValues: {
            name: user?.name || '',
        },
    });

    const passwordForm = useForm<PasswordFormValues>({
        resolver: zodResolver(passwordSchema),
        defaultValues: {
            currentPassword: '',
            newPassword: '',
            confirmPassword: '',
        }
    });

    const onProfileSubmit = (data: ProfileFormValues) => {
        updateUser({ name: data.name });
        addAlert({
            type: 'profile_updated',
            message: 'Your profile name has been updated.',
        });
        toast({
            title: "Profile Updated",
            description: "Your name has been successfully updated.",
        });
    };

    const onPasswordSubmit = (data: PasswordFormValues) => {
        console.log("Password change submitted", data); // This is a mock action
        passwordForm.reset();
        addAlert({
            type: 'password_changed',
            message: 'Your password has been changed.',
        });
        toast({
            title: "Password Changed",
            description: "Your password has been successfully updated.",
        });
    };

    const handleAvatarChange = (newAvatarUrl: string) => {
        updateUser({ avatarUrl: newAvatarUrl });
        addAlert({
            type: 'profile_updated',
            message: 'Your profile picture has been updated.',
        });
        toast({
            title: "Avatar Updated",
            description: "Your profile picture has been successfully changed.",
        });
    };

    if (!user) {
        return (
             <div className="p-4 md:p-6 lg:p-8">
                <p>Loading user profile...</p>
             </div>
        )
    }

    return (
        <div className="p-4 md:p-6 lg:p-8 space-y-8">
            <div>
                <h1 className="text-3xl font-bold font-headline">My Profile</h1>
                <p className="text-muted-foreground">View and manage your account details.</p>
            </div>

            <Card>
                <CardHeader>
                    <div className="flex items-center gap-4">
                        <Avatar className="h-16 w-16">
                            <AvatarImage src={user.avatarUrl} alt={user.name} />
                            <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <CardTitle className="text-2xl">{user.name}</CardTitle>
                            <CardDescription>{user.email}</CardDescription>
                        </div>
                    </div>
                </CardHeader>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Change Avatar</CardTitle>
                    <CardDescription>Select a new profile picture from the options below.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-4">
                    {availableAvatars.map((url) => (
                        <button key={url} onClick={() => handleAvatarChange(url)} className="rounded-full focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2">
                            <Avatar className={cn(
                                "h-16 w-16 border-2 transition-all",
                                user.avatarUrl === url ? "border-primary" : "border-transparent hover:border-primary/50"
                            )}>
                                <AvatarImage src={url} />
                                <AvatarFallback>AV</AvatarFallback>
                            </Avatar>
                        </button>
                    ))}
                </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card>
                    <Form {...profileForm}>
                        <form onSubmit={profileForm.handleSubmit(onProfileSubmit)}>
                            <CardHeader>
                                <CardTitle>Update Profile</CardTitle>
                                <CardDescription>Change your personal information.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <FormField
                                    control={profileForm.control}
                                    name="name"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Full Name</FormLabel>
                                            <FormControl>
                                                <Input {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <div className="space-y-2">
                                    <Label htmlFor="email">Email Address</Label>
                                    <Input id="email" type="email" defaultValue={user.email} disabled />
                                </div>
                                <Button type="submit" disabled={profileForm.formState.isSubmitting}>
                                    {profileForm.formState.isSubmitting ? 'Updating...' : 'Update Profile'}
                                </Button>
                            </CardContent>
                        </form>
                    </Form>
                </Card>

                <Card>
                     <Form {...passwordForm}>
                        <form onSubmit={passwordForm.handleSubmit(onPasswordSubmit)}>
                            <CardHeader>
                                <CardTitle>Change Password</CardTitle>
                                <CardDescription>For security, choose a strong new password.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <FormField
                                    control={passwordForm.control}
                                    name="currentPassword"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Current Password</FormLabel>
                                            <FormControl>
                                                <Input type="password" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                 <FormField
                                    control={passwordForm.control}
                                    name="newPassword"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>New Password</FormLabel>
                                            <FormControl>
                                                <Input type="password" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={passwordForm.control}
                                    name="confirmPassword"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Confirm New Password</FormLabel>
                                            <FormControl>
                                                <Input type="password" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <Button type="submit" disabled={passwordForm.formState.isSubmitting}>
                                    {passwordForm.formState.isSubmitting ? 'Changing...' : 'Change Password'}
                                </Button>
                            </CardContent>
                        </form>
                    </Form>
                </Card>
            </div>
        </div>
    );
}
