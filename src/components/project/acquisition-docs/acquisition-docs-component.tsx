'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from '@/components/ui/table';
import {
    Calendar,
    ChevronLeft,
    ChevronRight,
    Clock,
    Copy,
    Download,
    FileIcon,
    FileText,
    Globe,
    HardDrive,
    Info,
    MapPin,
    Search,
    Tag,
    User,
    X
} from 'lucide-react';
import { useMemo, useState } from 'react';

// Enhanced data structure for table
interface EnhancedScript {
  id: string;
  mainDomain: string;
  url: string;
  pdfUrl: string;
  fileName: string;
  fileType: string;
  fileSize: string;
  isDownloaded: boolean;
  status: string;
  countryName: string;
  category: string;
  targetScriptName: string;
  updatedAt: string;
  isScheduled: boolean;
}

// Expanded mock JSON data with 20 records
const mockTableData: EnhancedScript[] = [
  {
    id: '1',
    mainDomain: 'example.com',
    url: 'https://example.com/reports/annual-2024.pdf',
    pdfUrl: 'https://cdn.example.com/pdfs/annual-2024.pdf',
    fileName: 'example.com_annual_2024.pdf',
    fileType: 'PDF',
    fileSize: '2.4 MB',
    isDownloaded: true,
    status: 'ACTIVE',
    countryName: 'United States',
    category: 'Financial Reports',
    targetScriptName: 'Annual Report Scraper',
    updatedAt: '2024-08-20T10:30:00Z',
    isScheduled: false
  },
  {
    id: '2',
    mainDomain: 'testsite.org',
    url: 'https://testsite.org/documents/quarterly-q3.pdf',
    pdfUrl: 'https://cdn.example.com/pdfs/quarterly-q3.pdf',
    fileName: 'testsite.org_quarterly_q3.pdf',
    fileType: 'PDF',
    fileSize: '1.8 MB',
    isDownloaded: false,
    status: 'SCHEDULED',
    countryName: 'Canada',
    category: 'Quarterly Reports',
    targetScriptName: 'Quarterly Scraper',
    updatedAt: '2024-08-19T15:45:00Z',
    isScheduled: true
  },
  {
    id: '3',
    mainDomain: 'corporate.net',
    url: 'https://corporate.net/files/sustainability-2024.pdf',
    pdfUrl: 'https://cdn.example.com/pdfs/sustainability-2024.pdf',
    fileName: 'corporate.net_sustainability_2024.pdf',
    fileType: 'PDF',
    fileSize: '3.2 MB',
    isDownloaded: true,
    status: 'ACTIVE',
    countryName: 'United Kingdom',
    category: 'Sustainability',
    targetScriptName: 'ESG Report Scraper',
    updatedAt: '2024-08-18T09:20:00Z',
    isScheduled: false
  },
  {
    id: '4',
    mainDomain: 'finance.co',
    url: 'https://finance.co/reports/merger-analysis.pdf',
    pdfUrl: 'https://cdn.example.com/pdfs/merger-analysis.pdf',
    fileName: 'finance.co_merger_analysis.pdf',
    fileType: 'PDF',
    fileSize: '4.1 MB',
    isDownloaded: false,
    status: 'INACTIVE',
    countryName: 'Australia',
    category: 'M&A Reports',
    targetScriptName: 'Merger Scraper',
    updatedAt: '2024-08-17T14:10:00Z',
    isScheduled: false
  },
  {
    id: '5',
    mainDomain: 'research.edu',
    url: 'https://research.edu/papers/market-analysis-2024.pdf',
    pdfUrl: 'https://cdn.example.com/pdfs/market-analysis-2024.pdf',
    fileName: 'research.edu_market_analysis_2024.pdf',
    fileType: 'PDF',
    fileSize: '5.7 MB',
    isDownloaded: true,
    status: 'ACTIVE',
    countryName: 'Germany',
    category: 'Research Papers',
    targetScriptName: 'Academic Scraper',
    updatedAt: '2024-08-16T11:55:00Z',
    isScheduled: false
  },
  {
    id: '6',
    mainDomain: 'banking.com',
    url: 'https://banking.com/reports/risk-assessment-2024.pdf',
    pdfUrl: 'https://cdn.example.com/pdfs/risk-assessment-2024.pdf',
    fileName: 'banking.com_risk_assessment_2024.pdf',
    fileType: 'PDF',
    fileSize: '3.8 MB',
    isDownloaded: true,
    status: 'ACTIVE',
    countryName: 'Switzerland',
    category: 'Risk Reports',
    targetScriptName: 'Risk Analysis Scraper',
    updatedAt: '2024-08-15T08:30:00Z',
    isScheduled: false
  },
  {
    id: '7',
    mainDomain: 'tech-startup.io',
    url: 'https://tech-startup.io/docs/product-roadmap-2024.pdf',
    pdfUrl: 'https://cdn.example.com/pdfs/product-roadmap-2024.pdf',
    fileName: 'tech-startup.io_product_roadmap_2024.pdf',
    fileType: 'PDF',
    fileSize: '2.1 MB',
    isDownloaded: false,
    status: 'SCHEDULED',
    countryName: 'United States',
    category: 'Product Documentation',
    targetScriptName: 'Product Doc Scraper',
    updatedAt: '2024-08-14T16:20:00Z',
    isScheduled: true
  },
  {
    id: '8',
    mainDomain: 'healthcare.org',
    url: 'https://healthcare.org/reports/clinical-trials-2024.pdf',
    pdfUrl: 'https://cdn.example.com/pdfs/clinical-trials-2024.pdf',
    fileName: 'healthcare.org_clinical_trials_2024.pdf',
    fileType: 'PDF',
    fileSize: '6.2 MB',
    isDownloaded: true,
    status: 'ACTIVE',
    countryName: 'France',
    category: 'Healthcare Reports',
    targetScriptName: 'Clinical Data Scraper',
    updatedAt: '2024-08-13T12:45:00Z',
    isScheduled: false
  },
  {
    id: '9',
    mainDomain: 'energy.gov',
    url: 'https://energy.gov/documents/renewable-energy-outlook.pdf',
    pdfUrl: 'https://cdn.example.com/pdfs/renewable-energy-outlook.pdf',
    fileName: 'energy.gov_renewable_energy_outlook.pdf',
    fileType: 'PDF',
    fileSize: '4.5 MB',
    isDownloaded: false,
    status: 'INACTIVE',
    countryName: 'United States',
    category: 'Energy Reports',
    targetScriptName: 'Energy Policy Scraper',
    updatedAt: '2024-08-12T09:15:00Z',
    isScheduled: false
  },
  {
    id: '10',
    mainDomain: 'manufacturing.co.jp',
    url: 'https://manufacturing.co.jp/reports/industry-forecast-2024.pdf',
    pdfUrl: 'https://cdn.example.com/pdfs/industry-forecast-2024.pdf',
    fileName: 'manufacturing.co.jp_industry_forecast_2024.pdf',
    fileType: 'PDF',
    fileSize: '3.9 MB',
    isDownloaded: true,
    status: 'ACTIVE',
    countryName: 'Japan',
    category: 'Industry Reports',
    targetScriptName: 'Manufacturing Scraper',
    updatedAt: '2024-08-11T14:30:00Z',
    isScheduled: false
  },
  {
    id: '11',
    mainDomain: 'retail-chain.com',
    url: 'https://retail-chain.com/docs/consumer-trends-2024.pdf',
    pdfUrl: 'https://cdn.example.com/pdfs/consumer-trends-2024.pdf',
    fileName: 'retail-chain.com_consumer_trends_2024.pdf',
    fileType: 'PDF',
    fileSize: '2.7 MB',
    isDownloaded: false,
    status: 'SCHEDULED',
    countryName: 'United Kingdom',
    category: 'Consumer Reports',
    targetScriptName: 'Retail Analytics Scraper',
    updatedAt: '2024-08-10T11:20:00Z',
    isScheduled: true
  },
  {
    id: '12',
    mainDomain: 'logistics.de',
    url: 'https://logistics.de/reports/supply-chain-analysis.pdf',
    pdfUrl: 'https://cdn.example.com/pdfs/supply-chain-analysis.pdf',
    fileName: 'logistics.de_supply_chain_analysis.pdf',
    fileType: 'PDF',
    fileSize: '5.1 MB',
    isDownloaded: true,
    status: 'ACTIVE',
    countryName: 'Germany',
    category: 'Logistics Reports',
    targetScriptName: 'Supply Chain Scraper',
    updatedAt: '2024-08-09T13:40:00Z',
    isScheduled: false
  },
  {
    id: '13',
    mainDomain: 'telecom.ca',
    url: 'https://telecom.ca/documents/network-infrastructure-2024.pdf',
    pdfUrl: 'https://cdn.example.com/pdfs/network-infrastructure-2024.pdf',
    fileName: 'telecom.ca_network_infrastructure_2024.pdf',
    fileType: 'PDF',
    fileSize: '4.3 MB',
    isDownloaded: false,
    status: 'INACTIVE',
    countryName: 'Canada',
    category: 'Telecom Reports',
    targetScriptName: 'Network Analysis Scraper',
    updatedAt: '2024-08-08T10:25:00Z',
    isScheduled: false
  },
  {
    id: '14',
    mainDomain: 'insurance.au',
    url: 'https://insurance.au/reports/actuarial-study-2024.pdf',
    pdfUrl: 'https://cdn.example.com/pdfs/actuarial-study-2024.pdf',
    fileName: 'insurance.au_actuarial_study_2024.pdf',
    fileType: 'PDF',
    fileSize: '3.6 MB',
    isDownloaded: true,
    status: 'ACTIVE',
    countryName: 'Australia',
    category: 'Insurance Reports',
    targetScriptName: 'Actuarial Data Scraper',
    updatedAt: '2024-08-07T15:50:00Z',
    isScheduled: false
  },
  {
    id: '15',
    mainDomain: 'education.edu',
    url: 'https://education.edu/studies/learning-outcomes-2024.pdf',
    pdfUrl: 'https://cdn.example.com/pdfs/learning-outcomes-2024.pdf',
    fileName: 'education.edu_learning_outcomes_2024.pdf',
    fileType: 'PDF',
    fileSize: '2.9 MB',
    isDownloaded: false,
    status: 'SCHEDULED',
    countryName: 'United States',
    category: 'Education Reports',
    targetScriptName: 'Education Data Scraper',
    updatedAt: '2024-08-06T08:15:00Z',
    isScheduled: true
  },
  {
    id: '16',
    mainDomain: 'aviation.com',
    url: 'https://aviation.com/reports/flight-safety-analysis.pdf',
    pdfUrl: 'https://cdn.example.com/pdfs/flight-safety-analysis.pdf',
    fileName: 'aviation.com_flight_safety_analysis.pdf',
    fileType: 'PDF',
    fileSize: '4.8 MB',
    isDownloaded: true,
    status: 'ACTIVE',
    countryName: 'United States',
    category: 'Aviation Reports',
    targetScriptName: 'Aviation Safety Scraper',
    updatedAt: '2024-08-05T12:30:00Z',
    isScheduled: false
  },
  {
    id: '17',
    mainDomain: 'pharmaceutical.ch',
    url: 'https://pharmaceutical.ch/docs/drug-development-2024.pdf',
    pdfUrl: 'https://cdn.example.com/pdfs/drug-development-2024.pdf',
    fileName: 'pharmaceutical.ch_drug_development_2024.pdf',
    fileType: 'PDF',
    fileSize: '7.2 MB',
    isDownloaded: false,
    status: 'INACTIVE',
    countryName: 'Switzerland',
    category: 'Pharmaceutical Reports',
    targetScriptName: 'Pharma Research Scraper',
    updatedAt: '2024-08-04T09:45:00Z',
    isScheduled: false
  },
  {
    id: '18',
    mainDomain: 'agriculture.br',
    url: 'https://agriculture.br/reports/crop-yield-forecast.pdf',
    pdfUrl: 'https://cdn.example.com/pdfs/crop-yield-forecast.pdf',
    fileName: 'agriculture.br_crop_yield_forecast.pdf',
    fileType: 'PDF',
    fileSize: '3.4 MB',
    isDownloaded: true,
    status: 'ACTIVE',
    countryName: 'Brazil',
    category: 'Agriculture Reports',
    targetScriptName: 'Agriculture Data Scraper',
    updatedAt: '2024-08-03T14:20:00Z',
    isScheduled: false
  },
  {
    id: '19',
    mainDomain: 'mining.za',
    url: 'https://mining.za/documents/mineral-extraction-2024.pdf',
    pdfUrl: 'https://cdn.example.com/pdfs/mineral-extraction-2024.pdf',
    fileName: 'mining.za_mineral_extraction_2024.pdf',
    fileType: 'PDF',
    fileSize: '5.6 MB',
    isDownloaded: false,
    status: 'SCHEDULED',
    countryName: 'South Africa',
    category: 'Mining Reports',
    targetScriptName: 'Mining Operations Scraper',
    updatedAt: '2024-08-02T11:10:00Z',
    isScheduled: true
  },
  {
    id: '20',
    mainDomain: 'tourism.it',
    url: 'https://tourism.it/reports/visitor-statistics-2024.pdf',
    pdfUrl: 'https://cdn.example.com/pdfs/visitor-statistics-2024.pdf',
    fileName: 'tourism.it_visitor_statistics_2024.pdf',
    fileType: 'PDF',
    fileSize: '2.3 MB',
    isDownloaded: true,
    status: 'ACTIVE',
    countryName: 'Italy',
    category: 'Tourism Reports',
    targetScriptName: 'Tourism Analytics Scraper',
    updatedAt: '2024-08-01T16:35:00Z',
    isScheduled: false
  }
];

// Info Panel Component
function InfoPanel({ script, isOpen, onClose }: { script: EnhancedScript | null, isOpen: boolean, onClose: () => void }) {
  if (!isOpen || !script) return null;

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="fixed inset-y-0 right-0 w-96 bg-white border-l shadow-lg z-50 overflow-y-auto">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Document Details</h2>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>

        <div className="space-y-6">
          {/* PDF Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">PDF Name</label>
            <div className="flex items-center gap-2">
              <p className="text-sm text-gray-900 truncate flex-1">{script.fileName}</p>
              <Button variant="ghost" size="sm" onClick={() => copyToClipboard(script.fileName)}>
                <Copy className="w-3 h-3" />
              </Button>
            </div>
          </div>

          {/* URL */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">URL</label>
            <div className="flex items-center gap-2">
              <p className="text-sm text-gray-900 truncate flex-1">{script.url}</p>
              <Button variant="ghost" size="sm" onClick={() => copyToClipboard(script.url)}>
                <Copy className="w-3 h-3" />
              </Button>
            </div>
          </div>

          {/* PDF Downloaded URL */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">PDF Downloaded URL</label>
            <div className="flex items-center gap-2">
              <p className="text-sm text-gray-900 truncate flex-1">{script.pdfUrl}</p>
              <Button variant="ghost" size="sm" onClick={() => copyToClipboard(script.pdfUrl)}>
                <Copy className="w-3 h-3" />
              </Button>
            </div>
          </div>

          {/* Website */}
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-gray-500" />
            <div>
              <label className="block text-sm font-medium text-gray-700">Website</label>
              <p className="text-sm text-gray-900">{script.mainDomain}</p>
            </div>
          </div>

          {/* Downloaded Time */}
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-gray-500" />
            <div>
              <label className="block text-sm font-medium text-gray-700">Downloaded Time</label>
              <p className="text-sm text-gray-900">{formatDateTime(script.updatedAt)}</p>
            </div>
          </div>

          {/* Scraper Name */}
          <div className="flex items-center gap-2">
            <User className="w-4 h-4 text-gray-500" />
            <div>
              <label className="block text-sm font-medium text-gray-700">Scraper Name</label>
              <p className="text-sm text-gray-900">{script.targetScriptName}</p>
            </div>
          </div>

          {/* Next Download Time */}
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-gray-500" />
            <div>
              <label className="block text-sm font-medium text-gray-700">Next Download Time</label>
              <p className="text-sm text-gray-900">
                {formatDateTime(new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString())}
              </p>
            </div>
          </div>

          {/* File Size */}
          <div className="flex items-center gap-2">
            <HardDrive className="w-4 h-4 text-gray-500" />
            <div>
              <label className="block text-sm font-medium text-gray-700">File Size</label>
              <p className="text-sm text-gray-900">{script.fileSize}</p>
            </div>
          </div>

          {/* Number of Pages */}
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-gray-500" />
            <div>
              <label className="block text-sm font-medium text-gray-700">Number of Pages</label>
              <p className="text-sm text-gray-900">{Math.floor(Math.random() * 50) + 10}</p>
            </div>
          </div>

          {/* Country */}
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-gray-500" />
            <div>
              <label className="block text-sm font-medium text-gray-700">Country</label>
              <p className="text-sm text-gray-900">{script.countryName}</p>
            </div>
          </div>

          {/* Category */}
          <div className="flex items-center gap-2">
            <Tag className="w-4 h-4 text-gray-500" />
            <div>
              <label className="block text-sm font-medium text-gray-700">Category</label>
              <p className="text-sm text-gray-900">{script.category}</p>
            </div>
          </div>

          {/* Sub Category */}
          <div className="flex items-center gap-2">
            <Tag className="w-4 h-4 text-gray-500" />
            <div>
              <label className="block text-sm font-medium text-gray-700">Sub Category</label>
              <p className="text-sm text-gray-900">Sub {script.category}</p>
            </div>
          </div>

          {/* PDF Download Button */}
          <div className="pt-4 border-t">
            <Button className="w-full flex items-center gap-2">
              <Download className="w-4 h-4" />
              Download PDF
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export function AcquisitionDocsComponent() {
  // Filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [downloadFilter, setDownloadFilter] = useState<'all' | 'downloaded' | 'not-downloaded'>('all');
  const [fromDate, setFromDate] = useState('2024-01-15T00:00');
  const [toDate, setToDate] = useState('2024-08-01T23:59');
  
  // Selection states
  const [selectedScripts, setSelectedScripts] = useState<Set<string>>(new Set());
  const [isDownloading, setIsDownloading] = useState(false);
  
  // Info panel state
  const [selectedScript, setSelectedScript] = useState<EnhancedScript | null>(null);
  const [isInfoPanelOpen, setIsInfoPanelOpen] = useState(false);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Filter scripts based on search term and download status
  const filteredScripts = useMemo(() => {
    return mockTableData.filter(script => {
      const matchesSearch = script.fileName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           script.mainDomain.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesDownloadFilter = downloadFilter === 'all' || 
                                   (downloadFilter === 'downloaded' && script.isDownloaded) ||
                                   (downloadFilter === 'not-downloaded' && !script.isDownloaded);
      
      return matchesSearch && matchesDownloadFilter;
    });
  }, [searchTerm, downloadFilter]);

  // Pagination calculations
  const totalPages = Math.ceil(filteredScripts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentScripts = filteredScripts.slice(startIndex, endIndex);

  // Reset to first page when filters change
  useMemo(() => {
    setCurrentPage(1);
  }, [searchTerm, downloadFilter]);

  // Utility functions
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const truncateUrl = (url: string, maxLength: number = 40) => {
    return url.length > maxLength ? `${url.substring(0, maxLength)}...` : url;
  };

  const handleScriptSelect = (scriptId: string) => {
    const newSelected = new Set(selectedScripts);
    if (newSelected.has(scriptId)) {
      newSelected.delete(scriptId);
    } else {
      newSelected.add(scriptId);
    }
    setSelectedScripts(newSelected);
  };

  const handleSelectAll = () => {
    if (selectedScripts.size === currentScripts.length && currentScripts.length > 0) {
      // Deselect all current page items
      const newSelected = new Set(selectedScripts);
      currentScripts.forEach(script => newSelected.delete(script.id));
      setSelectedScripts(newSelected);
    } else {
      // Select all current page items
      const newSelected = new Set(selectedScripts);
      currentScripts.forEach(script => newSelected.add(script.id));
      setSelectedScripts(newSelected);
    }
  };

  const handleDownloadSelected = async () => {
    if (selectedScripts.size === 0) return;
    
    setIsDownloading(true);
    
    try {
      const selectedScriptsList = filteredScripts.filter(script => selectedScripts.has(script.id));
      
      for (const script of selectedScriptsList) {
        console.log(`Downloading PDF for script: ${script.id} - ${script.fileName}`);
        await new Promise(resolve => setTimeout(resolve, 500));
      }
      
      setSelectedScripts(new Set());
      alert(`Successfully downloaded ${selectedScriptsList.length} PDF files!`);
    } catch (error) {
      console.error('Error downloading PDFs:', error);
      alert('Error downloading PDF files. Please try again.');
    } finally {
      setIsDownloading(false);
    }
  };

  const handleInfoClick = (script: EnhancedScript) => {
    setSelectedScript(script);
    setIsInfoPanelOpen(true);
    // Removed the onInfoClick call to prevent script details modal
  };

  const handleReset = () => {
    setSearchTerm('');
    setDownloadFilter('all');
    setFromDate('');
    setToDate('');
    setSelectedScripts(new Set());
    setCurrentPage(1);
  };

  const handleRowClick = (script: EnhancedScript) => {
    handleScriptSelect(script.id);
  };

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
    <div className="space-y-6">
      <Card className="bg-white border shadow-sm">
        <CardHeader>
          

          {/* Filters */}
          <div className="space-y-4">
            {/* Search and Download Filter */}
            <div className="flex flex-col md:flex-row gap-4">
              {/* Search by filename */}
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Search by File Name</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    type="text"
                    placeholder="Search files..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              {/* Download Status Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Download Status</label>
                <div className="flex gap-4">
                  {[
                    { value: 'all', label: 'All' },
                    { value: 'downloaded', label: 'Downloaded' },
                    { value: 'not-downloaded', label: 'Not Downloaded' }
                  ].map(option => (
                    <label key={option.value} className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="downloadFilter"
                        value={option.value}
                        checked={downloadFilter === option.value}
                        onChange={(e) => setDownloadFilter(e.target.value as any)}
                        className="text-blue-600"
                      />
                      <span className="text-sm text-gray-700">{option.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Date Range Filters */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">From Date & Time</label>
                <input
                  type="datetime-local"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">To Date & Time</label>
                <input
                  type="datetime-local"
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Button onClick={handleReset} variant="outline" size="sm">
                  <X className="w-4 h-4 mr-1" />
                  Reset Filters
                </Button>
              </div>

              {/* Bulk actions */}
              {selectedScripts.size > 0 && (
                <Button
                  onClick={handleDownloadSelected}
                  disabled={isDownloading}
                  className="flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  {isDownloading ? 'Downloading...' : `Download ${selectedScripts.size} PDF${selectedScripts.size > 1 ? 's' : ''}`}
                </Button>
              )}
            </div>
          </div>
        </CardHeader>

        <CardContent>
          {filteredScripts.length === 0 ? (
            <div className="text-center py-12">
              <FileIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No Documents Found</h3>
              <p className="text-gray-600 mb-4">
                No documents match your current filters. Try adjusting your search criteria.
              </p>
              <Button onClick={handleReset} variant="outline">
                Clear Filters
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Select All Control */}
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={currentScripts.length > 0 && currentScripts.every(script => selectedScripts.has(script.id))}
                      onChange={handleSelectAll}
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                    />
                    <span className="text-sm font-medium text-gray-700">
                      Select All on Page ({currentScripts.length})
                    </span>
                  </div>
                  
                  {selectedScripts.size > 0 && (
                    <Badge variant="secondary" className="text-sm">
                      {selectedScripts.size} total selected
                    </Badge>
                  )}
                </div>

                {/* Pagination Info */}
                <div className="text-sm text-gray-600">
                  Showing {startIndex + 1}-{Math.min(endIndex, filteredScripts.length)} of {filteredScripts.length} documents
                </div>
              </div>

              {/* Table with reordered columns */}
              <Table className="border rounded-lg">
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-12"></TableHead>
                    <TableHead>File Name</TableHead>
                    <TableHead className="max-w-48">URL</TableHead>
                    <TableHead className="max-w-48">PDF URL</TableHead>
                    <TableHead className="w-24">File Type</TableHead>
                    <TableHead className="w-24">File Size</TableHead>
                    <TableHead className="w-28">Downloaded</TableHead>
                    <TableHead className="w-40">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {currentScripts.map((script) => (
                    <TableRow
                      key={script.id}
                      onClick={() => handleRowClick(script)}
                      className="cursor-pointer"
                      data-state={selectedScripts.has(script.id) ? 'selected' : undefined}
                    >
                      <TableCell>
                        <input
                          type="checkbox"
                          checked={selectedScripts.has(script.id)}
                          onChange={(e) => {
                            e.stopPropagation();
                            handleScriptSelect(script.id);
                          }}
                          className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                        />
                      </TableCell>
                      <TableCell>
                        <span className="text-sm text-gray-900">{script.fileName}</span>
                      </TableCell>
                      <TableCell className="max-w-48">
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-gray-900 truncate" title={script.url}>
                            {truncateUrl(script.url)}
                          </span>
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            onClick={(e) => {
                              e.stopPropagation();
                              copyToClipboard(script.url);
                            }}
                          >
                            <Copy className="w-3 h-3" />
                          </Button>
                        </div>
                      </TableCell>
                      <TableCell className="max-w-48">
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-gray-900 truncate" title={script.pdfUrl}>
                            {truncateUrl(script.pdfUrl)}
                          </span>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              copyToClipboard(script.pdfUrl);
                            }}
                          >
                            <Copy className="w-3 h-3" />
                          </Button>
                        </div>
                      </TableCell>
                      <TableCell className="w-24">
                        <Badge variant="outline" className="text-xs">
                          {script.fileType}
                        </Badge>
                      </TableCell>
                      <TableCell className="w-24">
                        <span className="text-sm text-gray-900">{script.fileSize}</span>
                      </TableCell>
                      <TableCell className="w-28">
                        <Badge 
                          className={script.isDownloaded 
                            ? 'bg-green-500 text-white' 
                            : 'bg-gray-500 text-white'
                          }
                        >
                          {script.isDownloaded ? 'Yes' : 'No'}
                        </Badge>
                      </TableCell>
                      <TableCell className="w-40">
                        <div className="flex items-center gap-2">
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={(e) => {
                              e.stopPropagation();
                              console.log('Download PDF:', script.id);
                            }}
                          >
                            <Download className="w-3 h-3 mr-1" />
                            Download
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleInfoClick(script);
                            }}
                          >
                            <Info className="w-3 h-3 mr-1" />
                            Info
                          </Button>
                        </div>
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
                    Page {currentPage} of {totalPages}
                  </div>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Info Panel */}
      <InfoPanel 
        script={selectedScript}
        isOpen={isInfoPanelOpen}
        onClose={() => setIsInfoPanelOpen(false)}
      />
    </div>
  );
}