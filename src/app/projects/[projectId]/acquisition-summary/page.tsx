'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table';
import { AlertCircle, ChevronLeft, ChevronRight, Copy, FileText } from 'lucide-react';
import { useState } from 'react';

export default function CrawlerDashboard() {
  // Get today's date in YYYY-MM-DD format
  const getTodayDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  // Get date 7 days ago
  const getWeekAgoDate = () => {
    const date = new Date();
    date.setDate(date.getDate() - 7);
    return date.toISOString().split('T')[0];
  };

  const [dateStart, setDateStart] = useState(getWeekAgoDate());
  const [dateEnd, setDateEnd] = useState(getTodayDate());
  const [channel, setChannel] = useState('');
  const [showAllUrls, setShowAllUrls] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Reset to page 1 when filters change
  const handleFilterChange = (filterType: 'channel' | 'dateStart' | 'dateEnd' | 'showAllUrls', value: string | boolean) => {
    setCurrentPage(1);
    if (filterType === 'channel') setChannel(value as string);
    if (filterType === 'dateStart') setDateStart(value as string);
    if (filterType === 'dateEnd') setDateEnd(value as string);
    if (filterType === 'showAllUrls') {
      setShowAllUrls(value as boolean);
      // If showing all URLs, reset other filters
      if (value === true) {
        setChannel('');
        setDateStart(getWeekAgoDate());
        setDateEnd(getTodayDate());
      }
    }
  };

  const weeklyData = [
    { day: 'Mon', count: 120 },
    { day: 'Tue', count: 150 },
    { day: 'Wed', count: 135 },
    { day: 'Thu', count: 200 },
    { day: 'Fri', count: 180 },
    { day: 'Sat', count: 220 },
    { day: 'Sun', count: 170 }
  ];

  const documents = [
    {
      id: '1',
      fileType: 'PDF',
      website: 'www.example.com',
      totalFiles: 55,
      url: 'https://example.com/reports/annual-2024.pdf',
      date: '2025-10-31',
      channel: 'web',
      modifications: 12,
      failed: 2,
      error: 'Connection timeout',
      deleted: 0
    },
    {
      id: '2',
      fileType: 'PDF',
      website: 'www.testsite.org',
      totalFiles: 42,
      url: 'https://testsite.org/documents/quarterly-q3.pdf',
      date: '2025-10-31',
      channel: 'api',
      modifications: 8,
      failed: 0,
      error: '',
      deleted: 1
    },
    {
      id: '3',
      fileType: 'PDF',
      website: 'www.corporate.net',
      totalFiles: 38,
      url: 'https://corporate.net/files/sustainability-2024.pdf',
      date: '2025-10-30',
      channel: 'web',
      modifications: 15,
      failed: 3,
      error: 'Authentication failed',
      deleted: 0
    },
    {
      id: '4',
      fileType: 'DOCX',
      website: 'www.finance.co',
      totalFiles: 29,
      url: 'https://finance.co/reports/merger-analysis.docx',
      date: '2025-10-30',
      channel: 'ftp',
      modifications: 5,
      failed: 1,
      error: 'File corrupted',
      deleted: 2
    },
    {
      id: '5',
      fileType: 'PDF',
      website: 'www.research.edu',
      totalFiles: 67,
      url: 'https://research.edu/papers/market-analysis-2024.pdf',
      date: '2025-10-29',
      channel: 'web',
      modifications: 20,
      failed: 0,
      error: '',
      deleted: 0
    },
    {
      id: '6',
      fileType: 'PDF',
      website: 'www.banking.com',
      totalFiles: 51,
      url: 'https://banking.com/reports/risk-assessment-2024.pdf',
      date: '2025-10-29',
      channel: 'api',
      modifications: 10,
      failed: 1,
      error: 'Network error',
      deleted: 1
    },
    {
      id: '7',
      fileType: 'XLSX',
      website: 'www.tech-startup.io',
      totalFiles: 33,
      url: 'https://tech-startup.io/docs/product-roadmap-2024.xlsx',
      date: '2025-10-28',
      channel: 'email',
      modifications: 7,
      failed: 0,
      error: '',
      deleted: 0
    },
    {
      id: '8',
      fileType: 'PDF',
      website: 'www.healthcare.org',
      totalFiles: 74,
      url: 'https://healthcare.org/reports/clinical-trials-2024.pdf',
      date: '2025-10-28',
      channel: 'web',
      modifications: 18,
      failed: 2,
      error: 'SSL certificate error',
      deleted: 1
    },
    {
      id: '9',
      fileType: 'PDF',
      website: 'www.government.gov',
      totalFiles: 45,
      url: 'https://government.gov/policy/new-regulations.pdf',
      date: '2025-10-27',
      channel: 'api',
      modifications: 9,
      failed: 0,
      error: '',
      deleted: 0
    },
    {
      id: '10',
      fileType: 'DOCX',
      website: 'www.media-corp.com',
      totalFiles: 32,
      url: 'https://media-corp.com/articles/breaking-news.docx',
      date: '2025-10-27',
      channel: 'web',
      modifications: 6,
      failed: 1,
      error: 'Timeout',
      deleted: 0
    },
    {
      id: '11',
      fileType: 'PDF',
      website: 'www.legal-firm.com',
      totalFiles: 61,
      url: 'https://legal-firm.com/cases/case-study-2024.pdf',
      date: '2025-10-26',
      channel: 'ftp',
      modifications: 14,
      failed: 2,
      error: 'Connection refused',
      deleted: 1
    },
    {
      id: '12',
      fileType: 'XLSX',
      website: 'www.analytics.io',
      totalFiles: 28,
      url: 'https://analytics.io/reports/quarterly-data.xlsx',
      date: '2025-10-26',
      channel: 'email',
      modifications: 4,
      failed: 0,
      error: '',
      deleted: 0
    }
  ];


  // Utility function to truncate URL
  const truncateUrl = (url: string, maxLength: number = 40) => {
    return url.length > maxLength ? `${url.substring(0, maxLength)}...` : url;
  };

  // Copy to clipboard function
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  // Filter documents based on channel and date range
  const filteredDocuments = documents.filter((doc) => {
    // If showing all URLs, bypass all filters
    if (showAllUrls) {
      return true;
    }
    
    // Filter by channel
    if (channel && doc.channel !== channel) {
      return false;
    }
    
    // Filter by date range
    if (dateStart && doc.date < dateStart) {
      return false;
    }
    if (dateEnd && doc.date > dateEnd) {
      return false;
    }
    
    return true;
  });

  // Pagination calculations
  const totalPages = Math.ceil(filteredDocuments.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentDocuments = filteredDocuments.slice(startIndex, endIndex);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 text-gray-900 p-8">
      {/* Header Section */}
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Acquisition Summary</h1>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 mb-6">
          <Card className="bg-white border shadow-sm hover:shadow-md transition-all duration-300 lg:col-span-1">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs font-medium text-gray-700">
                Scheduled URLs
              </CardTitle>
              <FileText className="w-3 h-3 text-gray-600" />
            </CardHeader>
            <CardContent>
              <div className="text-lg font-bold text-gray-900">24</div>
              <p className="text-xs text-gray-600">8 active</p>
            </CardContent>
          </Card>

          <Card className="bg-white border shadow-sm hover:shadow-md transition-all duration-300 lg:col-span-1">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs font-medium text-gray-700">
                Documents Acquired
              </CardTitle>
              <FileText className="w-3 h-3 text-gray-600" />
            </CardHeader>
            <CardContent>
              <div className="text-lg font-bold text-gray-900">36</div>
              <p className="text-xs text-gray-600">+12 today</p>
            </CardContent>
          </Card>

          <Card className="bg-red-50 border-red-200 shadow-sm hover:shadow-md transition-all duration-300 lg:col-span-1">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs font-medium text-red-700">
                Errors Rate
              </CardTitle>
              <AlertCircle className="w-3 h-3 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-lg font-bold text-red-600">5</div>
              <p className="text-xs text-red-600">+2 today</p>
            </CardContent>
          </Card>

          <Card className="bg-white border shadow-sm hover:shadow-md transition-all duration-300 lg:col-span-3">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-700">
                Documents per Week
              </CardTitle>
              <div className="h-4 w-4 text-gray-600">📊</div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="h-32 flex items-end justify-between gap-2">
                  {weeklyData.map((item, i) => (
                    <div key={i} className="flex flex-col items-center flex-1">
                      <div className="w-full flex items-end justify-center h-28">
                        <div
                          className="bg-blue-500/60 w-full rounded-t transition-all hover:bg-blue-600"
                          style={{ height: `${(item.count / 220) * 100}%` }}
                          title={`${item.day}: ${item.count} documents`}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between text-xs text-gray-500">
                  {weeklyData.map((item, i) => (
                    <div key={i} className="flex-1 text-center">
                      {item.day}
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-2 text-xs text-gray-600">Weekly total: {weeklyData.reduce((sum, item) => sum + item.count, 0)} documents</div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="show-all-urls"
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                checked={showAllUrls}
                onChange={(e) => handleFilterChange('showAllUrls', e.target.checked)}
              />
              <label htmlFor="show-all-urls" className="text-sm font-medium text-gray-700">
                Show All URLs
              </label>
            </div>
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <div className="flex items-center gap-2">
                <label htmlFor="channel" className="text-sm font-medium text-gray-700">
                  Channel:
                </label>
                <select
                  id="channel"
                  className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
                  value={channel}
                  onChange={(e) => handleFilterChange('channel', e.target.value)}
                  disabled={showAllUrls}
                >
                  <option value="">All Channels</option>
                  <option value="web">Web</option>
                  <option value="api">API</option>
                  <option value="ftp">FTP</option>
                  <option value="email">Email</option>
                </select>
              </div>
              <div className="flex items-center gap-2">
                <label htmlFor="date-from" className="text-sm font-medium text-gray-700">
                  From:
                </label>
                <input
                  id="date-from"
                  className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
                  type="date"
                  value={dateStart}
                  onChange={(e) => handleFilterChange('dateStart', e.target.value)}
                  disabled={showAllUrls}
                />
              </div>
              <div className="flex items-center gap-2">
                <label htmlFor="date-to" className="text-sm font-medium text-gray-700">
                  To:
                </label>
                <input
                  id="date-to"
                  className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
                  type="date"
                  value={dateEnd}
                  onChange={(e) => handleFilterChange('dateEnd', e.target.value)}
                  disabled={showAllUrls}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Documents Table - styled like Acquisition Documents */}
        <div className="space-y-4">
          <Table className="border rounded-lg">
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Website</TableHead>
                <TableHead className="max-w-48">URL</TableHead>
                <TableHead className="w-24">Total Files</TableHead>
                <TableHead className="w-24">File Type</TableHead>
                <TableHead>Modifications</TableHead>
                <TableHead>Failed</TableHead>
                <TableHead>Error</TableHead>
                <TableHead>Deleted</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {currentDocuments.map((doc) => (
                <TableRow key={doc.id}>
                  <TableCell>
                    <span className="text-sm text-gray-900">{doc.date}</span>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm text-gray-900 font-medium">{doc.website}</span>
                  </TableCell>
                  <TableCell className="max-w-48">
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-900 truncate" title={doc.url}>
                        {truncateUrl(doc.url)}
                      </span>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={(e) => {
                          e.stopPropagation();
                          copyToClipboard(doc.url);
                        }}
                      >
                        <Copy className="w-3 h-3" />
                      </Button>
                    </div>
                  </TableCell>
                  <TableCell className="w-24">
                    <span className="text-sm text-gray-900">{doc.totalFiles}</span>
                  </TableCell>
                  <TableCell className="w-24">
                    {doc.fileType ? (
                      <Badge variant="outline" className="text-xs">
                        {doc.fileType}
                      </Badge>
                    ) : (
                      <span className="text-xs text-gray-400">—</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <span className="text-sm text-gray-900">{doc.modifications}</span>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm text-gray-900">{doc.failed}</span>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm text-gray-900">{doc.error || '—'}</span>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm text-gray-900">{doc.deleted}</span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handlePrevPage}
                  disabled={currentPage === 1}
                >
                  <ChevronLeft className="w-4 h-4" />
                  Previous
                </Button>
                
                <div className="flex items-center gap-1">
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    let pageNumber;
                    if (totalPages <= 5) {
                      pageNumber = i + 1;
                    } else if (currentPage <= 3) {
                      pageNumber = i + 1;
                    } else if (currentPage >= totalPages - 2) {
                      pageNumber = totalPages - 4 + i;
                    } else {
                      pageNumber = currentPage - 2 + i;
                    }
                    
                    return (
                      <Button
                        key={pageNumber}
                        variant={currentPage === pageNumber ? "default" : "outline"}
                        size="sm"
                        onClick={() => handlePageChange(pageNumber)}
                        className="w-8 h-8 p-0"
                      >
                        {pageNumber}
                      </Button>
                    );
                  })}
                  
                  {totalPages > 5 && currentPage < totalPages - 2 && (
                    <>
                      <span className="text-gray-400 px-1">...</span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handlePageChange(totalPages)}
                        className="w-8 h-8 p-0"
                      >
                        {totalPages}
                      </Button>
                    </>
                  )}
                </div>
                
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleNextPage}
                  disabled={currentPage === totalPages}
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
              
              <div className="text-sm text-gray-600">
                Showing {startIndex + 1}-{Math.min(endIndex, filteredDocuments.length)} of {filteredDocuments.length} documents
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}