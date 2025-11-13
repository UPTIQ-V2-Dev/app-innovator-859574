import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { LogOut, User } from 'lucide-react';
import { authService } from '@/services/auth';
import { getStoredUser } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export const DashboardPage = () => {
    const navigate = useNavigate();
    const user = getStoredUser();

    const logoutMutation = useMutation({
        mutationFn: () => authService.logout(),
        onSuccess: () => {
            navigate('/login');
        },
        onError: (error) => {
            console.error('Logout failed:', error);
            // Force redirect to login even if logout fails
            navigate('/login');
        }
    });

    const handleLogout = () => {
        logoutMutation.mutate();
    };

    if (!user) {
        navigate('/login');
        return null;
    }

    return (
        <div className="min-h-screen bg-background p-6">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold">Dashboard</h1>
                        <p className="text-muted-foreground mt-1">
                            Welcome back, {user.name || user.email}
                        </p>
                    </div>
                    <Button
                        onClick={handleLogout}
                        variant="outline"
                        disabled={logoutMutation.isPending}
                    >
                        <LogOut className="h-4 w-4 mr-2" />
                        {logoutMutation.isPending ? 'Signing Out...' : 'Sign Out'}
                    </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Profile</CardTitle>
                            <User className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{user.name || 'User'}</div>
                            <CardDescription className="mt-1">
                                {user.email}
                            </CardDescription>
                            <div className="mt-3 space-y-1">
                                <p className="text-sm text-muted-foreground">
                                    Role: <span className="font-medium">{user.role}</span>
                                </p>
                                <p className="text-sm text-muted-foreground">
                                    Email Verified: {' '}
                                    <span className={`font-medium ${user.isEmailVerified ? 'text-green-600' : 'text-yellow-600'}`}>
                                        {user.isEmailVerified ? 'Yes' : 'No'}
                                    </span>
                                </p>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Getting Started</CardTitle>
                            <CardDescription>
                                Complete your profile setup
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <p className="text-sm text-muted-foreground">
                                • Profile information: ✓
                            </p>
                            <p className="text-sm text-muted-foreground">
                                • Email verification: {user.isEmailVerified ? '✓' : '○'}
                            </p>
                            <p className="text-sm text-muted-foreground">
                                • Dashboard tour: ○
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Quick Actions</CardTitle>
                            <CardDescription>
                                Common tasks and shortcuts
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <Button variant="outline" size="sm" className="w-full justify-start">
                                View Profile
                            </Button>
                            <Button variant="outline" size="sm" className="w-full justify-start">
                                Account Settings
                            </Button>
                            <Button variant="outline" size="sm" className="w-full justify-start">
                                Help Center
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
};