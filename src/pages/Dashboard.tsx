import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useNotifications } from '@/contexts/NotificationContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { 
  mockProperties, 
  mockUsers, 
  mockInquiries, 
  getPropertiesByOwner, 
  getInquiriesByOwner,
  getInquiriesByUser 
} from '@/data/mockData';
import {
  LayoutDashboard,
  Building2,
  MessageSquare,
  Heart,
  Users,
  TrendingUp,
  DollarSign,
  Eye,
  Plus,
  Edit,
  Trash2,
  Mail,
  Phone,
  Calendar,
  CreditCard,
  CheckCircle2,
  Clock,
  XCircle,
  BarChart3,
  Settings,
  Upload,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Link, useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [favorites] = useState<string[]>(['prop-1', 'prop-3']);

  if (!user) {
    return null;
  }

  // Get role-specific data
  const ownerProperties = user.role === 'owner' ? getPropertiesByOwner(user.id) : [];
  const ownerInquiries = user.role === 'owner' ? getInquiriesByOwner(user.id) : [];
  const buyerInquiries = user.role === 'buyer' ? getInquiriesByUser(user.id) : [];
  const favoriteProperties = mockProperties.filter((p) => favorites.includes(p.id));

  // Admin stats
  const adminStats = [
    { label: 'Total Properties', value: mockProperties.length, icon: Building2, change: '+12%' },
    { label: 'Total Users', value: mockUsers.length, icon: Users, change: '+8%' },
    { label: 'Inquiries', value: mockInquiries.length, icon: MessageSquare, change: '+23%' },
    { label: 'Revenue', value: '$45,230', icon: DollarSign, change: '+15%' },
  ];

  // Owner stats
  const ownerStats = [
    { label: 'My Listings', value: ownerProperties.length, icon: Building2 },
    { label: 'Total Views', value: 1254, icon: Eye },
    { label: 'Inquiries', value: ownerInquiries.length, icon: MessageSquare },
    { label: 'Revenue', value: '$8,500', icon: DollarSign },
  ];

  // Buyer stats
  const buyerStats = [
    { label: 'Saved Properties', value: favorites.length, icon: Heart },
    { label: 'My Inquiries', value: buyerInquiries.length, icon: MessageSquare },
    { label: 'Properties Viewed', value: 24, icon: Eye },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'new':
        return <Badge className="bg-primary">New</Badge>;
      case 'read':
        return <Badge variant="secondary">Read</Badge>;
      case 'responded':
        return <Badge className="bg-success text-success-foreground">Responded</Badge>;
      case 'closed':
        return <Badge variant="outline">Closed</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date(date));
  };

  // Admin Dashboard
  const AdminDashboard = () => (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {adminStats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="mt-1 text-3xl font-bold">{stat.value}</p>
                  <p className="mt-1 text-sm text-success">{stat.change}</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary">
                  <stat.icon className="h-6 w-6 text-secondary-foreground" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="users" className="space-y-4">
        <TabsList>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="properties">All Properties</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="users">
          <Card>
            <CardHeader>
              <CardTitle>User Management</CardTitle>
              <CardDescription>Manage all registered users</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Joined</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockUsers.map((u) => (
                    <TableRow key={u.id}>
                      <TableCell className="font-medium">{u.name}</TableCell>
                      <TableCell>{u.email}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="capitalize">
                          {u.role}
                        </Badge>
                      </TableCell>
                      <TableCell>{formatDate(u.createdAt)}</TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button size="sm" variant="ghost">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="ghost" className="text-destructive">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="properties">
          <Card>
            <CardHeader>
              <CardTitle>All Properties</CardTitle>
              <CardDescription>Manage all listed properties</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Property</TableHead>
                    <TableHead>Owner</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockProperties.map((p) => (
                    <TableRow key={p.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <img
                            src={p.images[0]}
                            alt={p.title}
                            className="h-10 w-14 rounded object-cover"
                          />
                          <span className="font-medium line-clamp-1">{p.title}</span>
                        </div>
                      </TableCell>
                      <TableCell>{p.ownerName}</TableCell>
                      <TableCell>
                        ${p.price.toLocaleString()}
                        {p.listingType === 'rent' && '/mo'}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={p.status === 'available' ? 'default' : 'secondary'}
                          className="capitalize"
                        >
                          {p.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button size="sm" variant="ghost" asChild>
                            <Link to={`/properties/${p.id}`}>
                              <Eye className="h-4 w-4" />
                            </Link>
                          </Button>
                          <Button size="sm" variant="ghost" className="text-destructive">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics">
          <Card>
            <CardHeader>
              <CardTitle>Platform Analytics</CardTitle>
              <CardDescription>Overview of platform performance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex h-64 items-center justify-center rounded-lg border border-dashed">
                <div className="text-center">
                  <BarChart3 className="mx-auto h-12 w-12 text-muted-foreground/50" />
                  <p className="mt-2 text-muted-foreground">Analytics charts placeholder</p>
                  <p className="text-sm text-muted-foreground">Connect to a backend for real data</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );

  // Owner Dashboard
  const OwnerDashboard = () => (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {ownerStats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="mt-1 text-3xl font-bold">{stat.value}</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary">
                  <stat.icon className="h-6 w-6 text-secondary-foreground" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="listings" className="space-y-4">
        <TabsList>
          <TabsTrigger value="listings">My Listings</TabsTrigger>
          <TabsTrigger value="inquiries">Inquiries</TabsTrigger>
          <TabsTrigger value="add">Add Property</TabsTrigger>
        </TabsList>

        <TabsContent value="listings">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>My Properties</CardTitle>
                <CardDescription>Manage your property listings</CardDescription>
              </div>
              <Button className="gap-2" onClick={() => navigate('/payment')}>
                <Plus className="h-4 w-4" />
                Add New
              </Button>
            </CardHeader>
            <CardContent>
              {ownerProperties.length > 0 ? (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Property</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {ownerProperties.map((p) => (
                      <TableRow key={p.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <img
                              src={p.images[0]}
                              alt={p.title}
                              className="h-10 w-14 rounded object-cover"
                            />
                            <span className="font-medium line-clamp-1">{p.title}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          ${p.price.toLocaleString()}
                          {p.listingType === 'rent' && '/mo'}
                        </TableCell>
                        <TableCell className="capitalize">{p.type}</TableCell>
                        <TableCell>
                          <Badge
                            variant={p.status === 'available' ? 'default' : 'secondary'}
                            className="capitalize"
                          >
                            {p.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button size="sm" variant="ghost" asChild>
                              <Link to={`/properties/${p.id}`}>
                                <Eye className="h-4 w-4" />
                              </Link>
                            </Button>
                            <Button size="sm" variant="ghost">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="ghost" className="text-destructive">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <div className="py-12 text-center">
                  <Building2 className="mx-auto h-12 w-12 text-muted-foreground/50" />
                  <p className="mt-2 text-muted-foreground">No properties listed yet</p>
                  <Button className="mt-4" onClick={() => navigate('/payment')}>
                    List Your First Property
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="inquiries">
          <Card>
            <CardHeader>
              <CardTitle>Property Inquiries</CardTitle>
              <CardDescription>Messages from potential buyers/renters</CardDescription>
            </CardHeader>
            <CardContent>
              {ownerInquiries.length > 0 ? (
                <div className="space-y-4">
                  {ownerInquiries.map((inquiry) => (
                    <div
                      key={inquiry.id}
                      className="rounded-lg border p-4 transition-colors hover:bg-muted/50"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h4 className="font-medium">{inquiry.userName}</h4>
                            {getStatusBadge(inquiry.status)}
                          </div>
                          <p className="mt-1 text-sm text-muted-foreground">
                            Re: {inquiry.propertyTitle}
                          </p>
                          <p className="mt-2 text-sm">{inquiry.message}</p>
                          <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Mail className="h-3 w-3" />
                              {inquiry.userEmail}
                            </span>
                            {inquiry.userPhone && (
                              <span className="flex items-center gap-1">
                                <Phone className="h-3 w-3" />
                                {inquiry.userPhone}
                              </span>
                            )}
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {formatDate(inquiry.createdAt)}
                            </span>
                          </div>
                        </div>
                        <Button size="sm" variant="outline">
                          Respond
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-12 text-center">
                  <MessageSquare className="mx-auto h-12 w-12 text-muted-foreground/50" />
                  <p className="mt-2 text-muted-foreground">No inquiries yet</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="add">
          <Card>
            <CardHeader>
              <CardTitle>Add New Property</CardTitle>
              <CardDescription>List a new property for sale or rent</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <Label htmlFor="title">Property Title</Label>
                    <Input id="title" placeholder="Beautiful Family Home" className="mt-1" />
                  </div>
                  <div>
                    <Label htmlFor="price">Price</Label>
                    <Input id="price" type="number" placeholder="500000" className="mt-1" />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  <div>
                    <Label htmlFor="type">Property Type</Label>
                    <Select>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="house">House</SelectItem>
                        <SelectItem value="apartment">Apartment</SelectItem>
                        <SelectItem value="condo">Condo</SelectItem>
                        <SelectItem value="villa">Villa</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="listing">Listing Type</Label>
                    <Select>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="For Sale/Rent" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="sale">For Sale</SelectItem>
                        <SelectItem value="rent">For Rent</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="bedrooms">Bedrooms</Label>
                    <Input id="bedrooms" type="number" placeholder="3" className="mt-1" />
                  </div>
                </div>

                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe your property..."
                    rows={4}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label>Property Images</Label>
                  <div className="mt-1 flex h-32 items-center justify-center rounded-lg border-2 border-dashed">
                    <div className="text-center">
                      <Upload className="mx-auto h-8 w-8 text-muted-foreground" />
                      <p className="mt-1 text-sm text-muted-foreground">
                        Drag and drop or click to upload
                      </p>
                    </div>
                  </div>
                </div>

                <Button
                  type="button"
                  className="w-full gradient-primary shadow-primary"
                  onClick={() => navigate('/payment')}
                >
                  <CreditCard className="mr-2 h-4 w-4" />
                  Proceed to Payment
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );

  // Buyer Dashboard
  const BuyerDashboard = () => (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-3">
        {buyerStats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="mt-1 text-3xl font-bold">{stat.value}</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary">
                  <stat.icon className="h-6 w-6 text-secondary-foreground" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="favorites" className="space-y-4">
        <TabsList>
          <TabsTrigger value="favorites">Saved Properties</TabsTrigger>
          <TabsTrigger value="inquiries">My Inquiries</TabsTrigger>
        </TabsList>

        <TabsContent value="favorites">
          <Card>
            <CardHeader>
              <CardTitle>Saved Properties</CardTitle>
              <CardDescription>Properties you've saved for later</CardDescription>
            </CardHeader>
            <CardContent>
              {favoriteProperties.length > 0 ? (
                <div className="grid gap-4 md:grid-cols-2">
                  {favoriteProperties.map((p) => (
                    <Link
                      key={p.id}
                      to={`/properties/${p.id}`}
                      className="group flex gap-4 rounded-lg border p-4 transition-colors hover:bg-muted/50"
                    >
                      <img
                        src={p.images[0]}
                        alt={p.title}
                        className="h-24 w-32 rounded object-cover"
                      />
                      <div className="flex-1">
                        <h4 className="font-medium group-hover:text-primary">
                          {p.title}
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          {p.address.city}, {p.address.state}
                        </p>
                        <p className="mt-2 text-lg font-bold text-primary">
                          ${p.price.toLocaleString()}
                          {p.listingType === 'rent' && '/mo'}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="py-12 text-center">
                  <Heart className="mx-auto h-12 w-12 text-muted-foreground/50" />
                  <p className="mt-2 text-muted-foreground">No saved properties</p>
                  <Button className="mt-4" asChild>
                    <Link to="/properties">Browse Properties</Link>
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="inquiries">
          <Card>
            <CardHeader>
              <CardTitle>My Inquiries</CardTitle>
              <CardDescription>Track your property inquiries</CardDescription>
            </CardHeader>
            <CardContent>
              {buyerInquiries.length > 0 ? (
                <div className="space-y-4">
                  {buyerInquiries.map((inquiry) => (
                    <div
                      key={inquiry.id}
                      className="rounded-lg border p-4 transition-colors hover:bg-muted/50"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <Link
                              to={`/properties/${inquiry.propertyId}`}
                              className="font-medium hover:text-primary"
                            >
                              {inquiry.propertyTitle}
                            </Link>
                            {getStatusBadge(inquiry.status)}
                          </div>
                          <p className="mt-2 text-sm text-muted-foreground">
                            {inquiry.message}
                          </p>
                          <p className="mt-2 text-xs text-muted-foreground">
                            Sent on {formatDate(inquiry.createdAt)}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-12 text-center">
                  <MessageSquare className="mx-auto h-12 w-12 text-muted-foreground/50" />
                  <p className="mt-2 text-muted-foreground">No inquiries yet</p>
                  <Button className="mt-4" asChild>
                    <Link to="/properties">Browse Properties</Link>
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Page Header */}
      <div className="border-b bg-muted/50">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl gradient-primary">
                <LayoutDashboard className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
                  Dashboard
                </h1>
                <p className="text-muted-foreground">
                  Welcome back, {user.name}!
                </p>
              </div>
            </div>
            <Badge className="capitalize text-sm py-1 px-3">
              {user.role}
            </Badge>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {user.role === 'admin' && <AdminDashboard />}
        {user.role === 'owner' && <OwnerDashboard />}
        {user.role === 'buyer' && <BuyerDashboard />}
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
