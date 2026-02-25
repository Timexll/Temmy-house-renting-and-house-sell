
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { MOCK_PROPERTIES } from '@/lib/mock-data';
import { 
  PlusCircle, 
  BarChart3, 
  Users, 
  Home, 
  CheckCircle2, 
  Clock, 
  Trash2, 
  Edit3,
  Search,
  MessageSquare
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Link from 'next/link';
import { Input } from '@/components/ui/input';

export default function AdminDashboard() {
  const stats = [
    { label: 'Total Properties', value: '1,245', icon: Home, color: 'text-primary' },
    { label: 'Pending Approval', value: '12', icon: Clock, color: 'text-amber-500' },
    { label: 'Active Users', value: '5,600', icon: Users, color: 'text-emerald-500' },
    { label: 'Inquiries Today', value: '48', icon: MessageSquare, color: 'text-accent' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-grow py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
            <div>
              <h1 className="text-4xl font-headline font-bold text-primary">Admin Dashboard</h1>
              <p className="text-muted-foreground">Manage your properties, users, and marketplace activity.</p>
            </div>
            <Link href="/admin/add">
              <Button className="h-12 px-6 gap-2 rounded-xl text-lg font-bold">
                <PlusCircle className="h-5 w-5" />
                Add New Listing
              </Button>
            </Link>
          </div>

          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {stats.map((stat, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border shadow-sm flex items-center gap-4">
                <div className={`h-12 w-12 rounded-xl bg-slate-50 flex items-center justify-center ${stat.color}`}>
                  <stat.icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
                  <p className="text-2xl font-bold text-primary">{stat.value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Listing Management */}
          <div className="bg-white rounded-3xl border shadow-sm overflow-hidden">
            <div className="p-8 border-b flex flex-col md:flex-row items-center justify-between gap-6">
              <h2 className="text-2xl font-headline font-bold text-primary">Recent Property Listings</h2>
              <div className="relative w-full md:w-80">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search listings..." className="pl-10 h-10 rounded-xl" />
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="bg-slate-50">
                  <TableRow>
                    <TableHead className="font-bold">Property</TableHead>
                    <TableHead className="font-bold">Type</TableHead>
                    <TableHead className="font-bold">Price</TableHead>
                    <TableHead className="font-bold">Status</TableHead>
                    <TableHead className="font-bold">Approval</TableHead>
                    <TableHead className="text-right font-bold">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {MOCK_PROPERTIES.map((p) => (
                    <TableRow key={p.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-14 rounded bg-slate-100 overflow-hidden shrink-0">
                            <img src={p.images[0]} className="w-full h-full object-cover" alt="" />
                          </div>
                          <div>
                            <p className="font-bold text-primary">{p.title}</p>
                            <p className="text-xs text-muted-foreground line-clamp-1">{p.location}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="capitalize">{p.type}</TableCell>
                      <TableCell className="font-medium">₦{p.price.toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={p.status === 'sale' ? "border-primary text-primary" : "border-accent text-accent"}>
                          For {p.status.charAt(0).toUpperCase() + p.status.slice(1)}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                          <span className="text-sm font-medium">Approved</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary">
                            <Edit3 className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            
            <div className="p-6 border-t bg-slate-50/50 flex items-center justify-between">
              <p className="text-sm text-muted-foreground">Showing 4 of 1,245 listings</p>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" disabled>Previous</Button>
                <Button variant="outline" size="sm">Next</Button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
