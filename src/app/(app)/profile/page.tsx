import Image from 'next/image';
import { AppHeader } from '@/components/app-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';

export default function ProfilePage() {
  const user = {
    name: 'Prep Pal User',
    email: 'user@preppal.com',
    avatar: 'https://picsum.photos/seed/user/100/100',
    bio: "I'm a passionate home cook who loves planning meals for the week. My goal is to eat healthy, save time, and reduce food waste. Prep Pal has been a game-changer for my weekly routine!",
    profileUrl: 'https://preppal.app/user/123'
  };

  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(user.profileUrl)}`;

  return (
    <div className="flex flex-1 flex-col">
      <AppHeader title="My Profile" />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="max-w-2xl mx-auto grid gap-8">
          <Card>
            <CardHeader className="flex flex-col sm:flex-row items-center gap-4">
              <Avatar className="h-24 w-24">
                <AvatarImage src={user.avatar} alt={user.name} />
                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="text-center sm:text-left">
                <CardTitle className="text-2xl">{user.name}</CardTitle>
                <CardDescription>{user.email}</CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <Separator className="my-4" />
              <h3 className="font-semibold text-lg mb-2">About Me</h3>
              <p className="text-muted-foreground">{user.bio}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Share My Profile</CardTitle>
              <CardDescription>
                Let others see your favorite recipes by sharing your profile link.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center gap-4">
              <div className="p-4 bg-white rounded-lg border">
                <Image 
                  src={qrCodeUrl} 
                  alt="Profile QR Code" 
                  width={200} 
                  height={200} 
                  data-ai-hint="qr code"
                />
              </div>
              <p className="text-sm text-muted-foreground">
                Scan this QR code to view my profile.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
