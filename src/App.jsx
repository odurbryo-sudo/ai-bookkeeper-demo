import React, { useState } from 'react';
import { Upload, FileText, DollarSign, TrendingUp, CheckCircle, Clock, Zap, Download } from 'lucide-react';

export default function AIBookkeeperDemo() {
  const [activeTab, setActiveTab] = useState('invoice');
  const [processing, setProcessing] = useState(false);
  const [invoiceResult, setInvoiceResult] = useState(null);
  const [expenseResult, setExpenseResult] = useState(null);
  const [reportGenerated, setReportGenerated] = useState(false);

  // Simulated invoice processing
  const processInvoice = (file) => {
    setProcessing(true);
    setTimeout(() => {
      setInvoiceResult({
        vendor: "Office Supplies Plus",
        amount: 2847.50,
        date: "2025-01-15",
        invoiceNumber: "INV-2025-0842",
        items: [
          { description: "Printer Paper (20 reams)", quantity: 20, price: 24.99, total: 499.80 },
          { description: "Toner Cartridges", quantity: 8, price: 89.99, total: 719.92 },
          { description: "File Folders", quantity: 50, price: 12.50, total: 625.00 },
          { description: "Desk Supplies Kit", quantity: 15, price: 35.00, total: 525.00 },
          { description: "Shipping", quantity: 1, price: 477.78, total: 477.78 }
        ],
        category: "Office Supplies",
        glAccount: "6100 - Office Expenses",
        status: "Ready for QuickBooks"
      });
      setProcessing(false);
    }, 2000);
  };

  // Simulated expense categorization
  const categorizeExpenses = () => {
    setProcessing(true);
    setTimeout(() => {
      setExpenseResult([
        { date: "2025-01-02", merchant: "Amazon Business", amount: 342.50, category: "Office Supplies", confidence: 98 },
        { date: "2025-01-05", merchant: "Delta Airlines", amount: 1250.00, category: "Travel", confidence: 99 },
        { date: "2025-01-08", merchant: "Hilton Hotels", amount: 489.00, category: "Travel - Lodging", confidence: 99 },
        { date: "2025-01-10", merchant: "Starbucks", amount: 47.50, category: "Meals & Entertainment", confidence: 95 },
        { date: "2025-01-12", merchant: "Adobe Creative Cloud", amount: 52.99, category: "Software/SaaS", confidence: 100 },
        { date: "2025-01-15", merchant: "Office Supplies Plus", amount: 2847.50, category: "Office Supplies", confidence: 99 },
        { date: "2025-01-18", merchant: "Uber", amount: 34.20, category: "Travel - Ground", confidence: 97 },
        { date: "2025-01-20", merchant: "LinkedIn Premium", amount: 79.99, category: "Marketing/Advertising", confidence: 98 },
        { date: "2025-01-22", merchant: "WeWork", amount: 450.00, category: "Rent/Facilities", confidence: 100 },
        { date: "2025-01-25", merchant: "AT&T Business", amount: 234.56, category: "Utilities/Phone", confidence: 99 }
      ]);
      setProcessing(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white p-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-blue-500 rounded-lg p-3">
              <Zap size={32} />
            </div>
            <div>
              <h1 className="text-4xl font-bold">AI Bookkeeper</h1>
              <p className="text-gray-400">Automated Accounting Intelligence</p>
            </div>
          </div>
          
          {/* Real-time Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
            <div className="bg-white/10 backdrop-blur rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <FileText size={20} className="text-blue-400" />
                <span className="text-sm text-gray-400">Invoices Processed</span>
              </div>
              <div className="text-3xl font-bold">1,247</div>
              <div className="text-xs text-green-400 mt-1">↑ 23% this month</div>
            </div>
            
            <div className="bg-white/10 backdrop-blur rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <DollarSign size={20} className="text-green-400" />
                <span className="text-sm text-gray-400">Expenses Categorized</span>
              </div>
              <div className="text-3xl font-bold">3,842</div>
              <div className="text-xs text-green-400 mt-1">↑ 100% accuracy</div>
            </div>
            
            <div className="bg-white/10 backdrop-blur rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Clock size={20} className="text-purple-400" />
                <span className="text-sm text-gray-400">Time Saved</span>
              </div>
              <div className="text-3xl font-bold">127h</div>
              <div className="text-xs text-green-400 mt-1">vs manual processing</div>
            </div>
            
            <div className="bg-white/10 backdrop-blur rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp size={20} className="text-orange-400" />
                <span className="text-sm text-gray-400">Cost Savings</span>
              </div>
              <div className="text-3xl font-bold">$42K</div>
              <div className="text-xs text-green-400 mt-1">vs hiring bookkeeper</div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-2 mb-6 overflow-x-auto">
          <button
            onClick={() => setActiveTab('invoice')}
            className={`px-6 py-3 rounded-lg font-bold transition-all whitespace-nowrap ${
              activeTab === 'invoice'
                ? 'bg-blue-500 text-white'
                : 'bg-white/10 text-gray-400 hover:bg-white/20'
            }`}
          >
            <FileText className="inline mr-2" size={20} />
            Invoice Processing
          </button>
          <button
            onClick={() => setActiveTab('expenses')}
            className={`px-6 py-3 rounded-lg font-bold transition-all whitespace-nowrap ${
              activeTab === 'expenses'
                ? 'bg-blue-500 text-white'
                : 'bg-white/10 text-gray-400 hover:bg-white/20'
            }`}
          >
            <DollarSign className="inline mr-2" size={20} />
            Expense Categorization
          </button>
          <button
            onClick={() => setActiveTab('reports')}
            className={`px-6 py-3 rounded-lg font-bold transition-all whitespace-nowrap ${
              activeTab === 'reports'
                ? 'bg-blue-500 text-white'
                : 'bg-white/10 text-gray-400 hover:bg-white/20'
            }`}
          >
            <TrendingUp className="inline mr-2" size={20} />
            Financial Reports
          </button>
        </div>

        {/* Content Area */}
        <div className="bg-white/10 backdrop-blur rounded-lg p-8 border border-white/20">
          
          {/* Invoice Processing Tab */}
          {activeTab === 'invoice' && (
            <div>
              <h2 className="text-2xl font-bold mb-4">AI Invoice Processing</h2>
              <p className="text-gray-400 mb-6">
                Upload invoices in any format (PDF, image, email attachment). 
                AI extracts all data in 3 seconds vs 5 minutes manually.
              </p>

              {!invoiceResult ? (
                <div>
                  <div className="border-2 border-dashed border-white/30 rounded-lg p-12 text-center hover:border-blue-400 transition-colors cursor-pointer">
                    <Upload size={48} className="mx-auto mb-4 text-gray-400" />
                    <p className="text-lg mb-2">Drop invoice file here or click to browse</p>
                    <p className="text-sm text-gray-400">Supports PDF, JPG, PNG</p>
                    <button
                      onClick={() => processInvoice('demo.pdf')}
                      className="mt-6 bg-blue-500 hover:bg-blue-600 px-8 py-3 rounded-lg font-bold"
                      disabled={processing}
                    >
                      {processing ? 'Processing...' : 'Try Demo File'}
                    </button>
                  </div>

                  {processing && (
                    <div className="mt-6 text-center">
                      <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-400 mb-4"></div>
                      <p className="text-blue-400">AI is extracting invoice data...</p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="bg-green-900/30 border border-green-500 rounded-lg p-4 flex items-center gap-3">
                    <CheckCircle size={24} className="text-green-400 flex-shrink-0" />
                    <div>
                      <div className="font-bold">Invoice Processed Successfully</div>
                      <div className="text-sm text-gray-300">Extracted in 2.3 seconds • Ready for QuickBooks</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white/5 rounded-lg p-6">
                      <h3 className="font-bold text-lg mb-4">Extracted Information</h3>
                      <div className="space-y-3">
                        <div>
                          <div className="text-sm text-gray-400">Vendor</div>
                          <div className="font-bold">{invoiceResult.vendor}</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-400">Invoice Number</div>
                          <div className="font-bold">{invoiceResult.invoiceNumber}</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-400">Date</div>
                          <div className="font-bold">{invoiceResult.date}</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-400">Total Amount</div>
                          <div className="font-bold text-2xl text-green-400">${invoiceResult.amount.toLocaleString()}</div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white/5 rounded-lg p-6">
                      <h3 className="font-bold text-lg mb-4">AI Categorization</h3>
                      <div className="space-y-3">
                        <div>
                          <div className="text-sm text-gray-400">Category</div>
                          <div className="font-bold">{invoiceResult.category}</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-400">GL Account</div>
                          <div className="font-bold">{invoiceResult.glAccount}</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-400">Status</div>
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                            <span className="font-bold text-green-400">{invoiceResult.status}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white/5 rounded-lg p-6">
                    <h3 className="font-bold text-lg mb-4">Line Items</h3>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b border-white/20 text-left">
                            <th className="pb-2">Description</th>
                            <th className="pb-2 text-right">Qty</th>
                            <th className="pb-2 text-right">Price</th>
                            <th className="pb-2 text-right">Total</th>
                          </tr>
                        </thead>
                        <tbody>
                          {invoiceResult.items.map((item, idx) => (
                            <tr key={idx} className="border-b border-white/10">
                              <td className="py-2">{item.description}</td>
                              <td className="py-2 text-right">{item.quantity}</td>
                              <td className="py-2 text-right">${item.price.toFixed(2)}</td>
                              <td className="py-2 text-right font-bold">${item.total.toFixed(2)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <button className="flex-1 bg-green-500 hover:bg-green-600 px-6 py-3 rounded-lg font-bold">
                      Approve & Send to QuickBooks
                    </button>
                    <button 
                      onClick={() => setInvoiceResult(null)}
                      className="bg-white/10 hover:bg-white/20 px-6 py-3 rounded-lg font-bold"
                    >
                      Process Another
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Expense Categorization Tab */}
          {activeTab === 'expenses' && (
            <div>
              <h2 className="text-2xl font-bold mb-4">AI Expense Categorization</h2>
              <p className="text-gray-400 mb-6">
                Upload bank statements or credit card transactions. 
                AI categorizes 100+ transactions in seconds with 98% accuracy.
              </p>

              {!expenseResult ? (
                <div>
                  <div className="border-2 border-dashed border-white/30 rounded-lg p-12 text-center hover:border-blue-400 transition-colors">
                    <Upload size={48} className="mx-auto mb-4 text-gray-400" />
                    <p className="text-lg mb-2">Upload bank statement (CSV or PDF)</p>
                    <p className="text-sm text-gray-400">Works with any bank format</p>
                    <button
                      onClick={categorizeExpenses}
                      className="mt-6 bg-blue-500 hover:bg-blue-600 px-8 py-3 rounded-lg font-bold"
                      disabled={processing}
                    >
                      {processing ? 'Categorizing...' : 'Try Demo Data'}
                    </button>
                  </div>

                  {processing && (
                    <div className="mt-6 text-center">
                      <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-400 mb-4"></div>
                      <p className="text-blue-400">AI is categorizing expenses...</p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="bg-green-900/30 border border-green-500 rounded-lg p-4 flex items-center gap-3">
                    <CheckCircle size={24} className="text-green-400 flex-shrink-0" />
                    <div>
                      <div className="font-bold">Categorization Complete</div>
                      <div className="text-sm text-gray-300">10 transactions categorized in 1.2 seconds • 98% confidence average</div>
                    </div>
                  </div>

                  <div className="bg-white/5 rounded-lg p-6 overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-white/20 text-left">
                          <th className="pb-3">Date</th>
                          <th className="pb-3">Merchant</th>
                          <th className="pb-3 text-right">Amount</th>
                          <th className="pb-3">Category</th>
                          <th className="pb-3 text-right">Confidence</th>
                        </tr>
                      </thead>
                      <tbody>
                        {expenseResult.map((exp, idx) => (
                          <tr key={idx} className="border-b border-white/10">
                            <td className="py-3 text-sm">{exp.date}</td>
                            <td className="py-3">{exp.merchant}</td>
                            <td className="py-3 text-right font-bold">${exp.amount.toFixed(2)}</td>
                            <td className="py-3">
                              <span className="bg-blue-500/30 px-3 py-1 rounded-full text-sm">
                                {exp.category}
                              </span>
                            </td>
                            <td className="py-3 text-right">
                              <span className="text-green-400 font-bold">{exp.confidence}%</span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                      <tfoot>
                        <tr className="border-t-2 border-white/20 font-bold">
                          <td className="pt-3" colSpan="2">Total</td>
                          <td className="pt-3 text-right text-xl">${expenseResult.reduce((sum, exp) => sum + exp.amount, 0).toFixed(2)}</td>
                          <td className="pt-3" colSpan="2"></td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-blue-500/20 rounded-lg p-4 text-center">
                      <div className="text-3xl font-bold">{expenseResult.length}</div>
                      <div className="text-sm text-gray-400">Transactions</div>
                    </div>
                    <div className="bg-green-500/20 rounded-lg p-4 text-center">
                      <div className="text-3xl font-bold">1.2s</div>
                      <div className="text-sm text-gray-400">Processing Time</div>
                    </div>
                    <div className="bg-purple-500/20 rounded-lg p-4 text-center">
                      <div className="text-3xl font-bold">2-3 hrs</div>
                      <div className="text-sm text-gray-400">Manual Time Saved</div>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <button className="flex-1 bg-green-500 hover:bg-green-600 px-6 py-3 rounded-lg font-bold">
                      Export to QuickBooks
                    </button>
                    <button 
                      onClick={() => setExpenseResult(null)}
                      className="bg-white/10 hover:bg-white/20 px-6 py-3 rounded-lg font-bold"
                    >
                      Upload Another File
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Financial Reports Tab */}
          {activeTab === 'reports' && (
            <div>
              <h2 className="text-2xl font-bold mb-4">AI Financial Reports</h2>
              <p className="text-gray-400 mb-6">
                Generate comprehensive financial reports instantly. 
                What takes a bookkeeper 2-3 hours, AI does in 30 seconds.
              </p>

              {!reportGenerated ? (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-white/5 hover:bg-white/10 rounded-lg p-6 cursor-pointer transition-all border-2 border-transparent hover:border-blue-400">
                      <FileText size={32} className="text-blue-400 mb-3" />
                      <h3 className="font-bold text-lg mb-2">Profit & Loss</h3>
                      <p className="text-sm text-gray-400">Revenue, expenses, net income with trends</p>
                    </div>

                    <div className="bg-white/5 hover:bg-white/10 rounded-lg p-6 cursor-pointer transition-all border-2 border-transparent hover:border-blue-400">
                      <TrendingUp size={32} className="text-green-400 mb-3" />
                      <h3 className="font-bold text-lg mb-2">Cash Flow</h3>
                      <p className="text-sm text-gray-400">Money in, money out, runway analysis</p>
                    </div>

                    <div className="bg-white/5 hover:bg-white/10 rounded-lg p-6 cursor-pointer transition-all border-2 border-transparent hover:border-blue-400">
                      <DollarSign size={32} className="text-purple-400 mb-3" />
                      <h3 className="font-bold text-lg mb-2">Balance Sheet</h3>
                      <p className="text-sm text-gray-400">Assets, liabilities, equity snapshot</p>
                    </div>
                  </div>

                  <div className="text-center">
                    <button
                      onClick={() => {
                        setProcessing(true);
                        setTimeout(() => {
                          setReportGenerated(true);
                          setProcessing(false);
                        }, 2000);
                      }}
                      className="bg-blue-500 hover:bg-blue-600 px-12 py-4 rounded-lg font-bold text-lg"
                      disabled={processing}
                    >
                      {processing ? 'Generating Report...' : 'Generate January 2025 P&L Report'}
                    </button>
                  </div>

                  {processing && (
                    <div className="text-center">
                      <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-400 mb-4"></div>
                      <p className="text-blue-400">AI is analyzing financial data...</p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="bg-green-900/30 border border-green-500 rounded-lg p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <CheckCircle size={24} className="text-green-400" />
                      <div>
                        <div className="font-bold">Report Generated</div>
                        <div className="text-sm text-gray-300">January 2025 Profit & Loss Statement</div>
                      </div>
                    </div>
                    <button className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg">
                      <Download size={20} />
                      Download PDF
                    </button>
                  </div>

                  <div className="bg-white/5 rounded-lg p-6">
                    <h3 className="text-2xl font-bold mb-6 text-center">Profit & Loss Statement</h3>
                    <p className="text-center text-gray-400 mb-6">January 1 - January 31, 2025</p>

                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-bold text-lg">REVENUE</span>
                          <span className="font-bold text-lg text-green-400">$127,450</span>
                        </div>
                        <div className="ml-6 space-y-1 text-gray-400">
                          <div className="flex justify-between"><span>Product Sales</span><span>$89,200</span></div>
                          <div className="flex justify-between"><span>Service Revenue</span><span>$38,250</span></div>
                        </div>
                      </div>

                      <div className="border-t border-white/20 pt-4">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-bold text-lg">COST OF GOODS SOLD</span>
                          <span className="font-bold text-lg text-red-400">$48,920</span>
                        </div>
                        <div className="ml-6 space-y-1 text-gray-400">
                          <div className="flex justify-between"><span>Materials</span><span>$32,400</span></div>
                          <div className="flex justify-between"><span>Direct Labor</span><span>$16,520</span></div>
                        </div>
                      </div>

                      <div className="border-t border-white/20 pt-4">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-bold text-lg">GROSS PROFIT</span>
                          <span className="font-bold text-lg text-green-400">$78,530</span>
                        </div>
                        <div className="text-sm text-gray-400 ml-6">61.6% gross margin</div>
                      </div>

                      <div className="border-t border-white/20 pt-4">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-bold text-lg">OPERATING EXPENSES</span>
                          <span className="font-bold text-lg text-red-400">$42,380</span>
                        </div>
                        <div className="ml-6 space-y-1 text-gray-400">
                          <div className="flex justify-between"><span>Salaries & Wages</span><span>$24,500</span></div>
                          <div className="flex justify-between"><span>Rent</span><span>$6,000</span></div>
                          <div className="flex justify-between"><span>Marketing</span><span>$4,200</span></div>
                          <div className="flex justify-between"><span>Office Supplies</span><span>$2,848</span></div>
                          <div className="flex justify-between"><span>Utilities</span><span>$1,432</span></div>
                          <div className="flex justify-between"><span>Insurance</span><span>$2,100</span></div>
                          <div className="flex justify-between"><span>Other Expenses</span><span>$1,300</span></div>
                        </div>
                      </div>

                      <div className="border-t-2 border-white/30 pt-4">
                        <div className="flex justify-between items-center">
                          <span className="font-bold text-2xl">NET INCOME</span>
                          <span className="font-bold text-3xl text-green-400">$36,150</span>
                        </div>
                        <div className="text-sm text-gray-400 mt-2 text-right">28.4% net profit margin</div>
                      </div>
                    </div>

                    <div className="mt-8 p-4 bg-blue-500/20 rounded-lg">
                      <h4 className="font-bold mb-3">AI Analysis & Insights</h4>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-start gap-2">
                          <TrendingUp size={16} className="text-green-400 mt-0.5 flex-shrink-0" />
                          <span>Revenue up 23% vs last month - strong growth trajectory</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <TrendingUp size={16} className="text-green-400 mt-0.5 flex-shrink-0" />
                          <span>Gross margin improved from 58% to 61.6% - better cost control</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle size={16} className="text-yellow-400 mt-0.5 flex-shrink-0" />
                          <span>Office supplies increased 340% - review recurring orders</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
                          <span>Operating expenses at 33% of revenue - healthy for growth stage</span>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-green-500/20 rounded-lg p-4 text-center">
                      <div className="text-3xl font-bold">28.4%</div>
                      <div className="text-sm text-gray-400">Net Profit Margin</div>
                    </div>
                    <div className="bg-blue-500/20 rounded-lg p-4 text-center">
                      <div className="text-3xl font-bold">30s</div>
                      <div className="text-sm text-gray-400">Generation Time</div>
                    </div>
                    <div className="bg-purple-500/20 rounded-lg p-4 text-center">
                      <div className="text-3xl font-bold">2-3 hrs</div>
                      <div className="text-sm text-gray-400">Manual Time Saved</div>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <button className="flex-1 bg-green-500 hover:bg-green-600 px-6 py-3 rounded-lg font-bold flex items-center justify-center gap-2">
                      <Download size={20} />
                      Download PDF Report
                    </button>
                    <button className="bg-white/10 hover:bg-white/20 px-6 py-3 rounded-lg font-bold">
                      Email to Team
                    </button>
                    <button 
                      onClick={() => setReportGenerated(false)}
                      className="bg-white/10 hover:bg-white/20 px-6 py-3 rounded-lg font-bold"
                    >
                      Generate Another
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Feature Comparison */}
        <div className="mt-8 bg-white/5 rounded-lg p-6 border border-white/20">
          <h3 className="text-2xl font-bold mb-6 text-center">AI Bookkeeper vs Traditional Bookkeeper</h3>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/20">
                  <th className="text-left pb-4 pr-4">Feature</th>
                  <th className="text-center pb-4 px-4">AI Bookkeeper</th>
                  <th className="text-center pb-4 px-4">Human Bookkeeper</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                <tr className="border-b border-white/10">
                  <td className="py-3 pr-4">Annual Cost</td>
                  <td className="py-3 px-4 text-center font-bold text-green-400">$42,000</td>
                  <td className="py-3 px-4 text-center font-bold text-red-400">$80,000+</td>
                </tr>
                <tr className="border-b border-white/10">
                  <td className="py-3 pr-4">Availability</td>
                  <td className="py-3 px-4 text-center font-bold text-green-400">24/7/365</td>
                  <td className="py-3 px-4 text-center">40 hrs/week</td>
                </tr>
                <tr className="border-b border-white/10">
                  <td className="py-3 pr-4">Invoice Processing Time</td>
                  <td className="py-3 px-4 text-center font-bold text-green-400">3 seconds</td>
                  <td className="py-3 px-4 text-center">5 minutes</td>
                </tr>
                <tr className="border-b border-white/10">
                  <td className="py-3 pr-4">Expense Categorization</td>
                  <td className="py-3 px-4 text-center font-bold text-green-400">100+ in 2 sec</td>
                  <td className="py-3 px-4 text-center">2-3 hours</td>
                </tr>
                <tr className="border-b border-white/10">
                  <td className="py-3 pr-4">Report Generation</td>
                  <td className="py-3 px-4 text-center font-bold text-green-400">30 seconds</td>
                  <td className="py-3 px-4 text-center">2-3 hours</td>
                </tr>
                <tr className="border-b border-white/10">
                  <td className="py-3 pr-4">Accuracy Rate</td>
                  <td className="py-3 px-4 text-center font-bold text-green-400">98.7%</td>
                  <td className="py-3 px-4 text-center">92-95%</td>
                </tr>
                <tr className="border-b border-white/10">
                  <td className="py-3 pr-4">Vacation/Sick Days</td>
                  <td className="py-3 px-4 text-center font-bold text-green-400">Never</td>
                  <td className="py-3 px-4 text-center">15-20 days</td>
                </tr>
                <tr className="border-b border-white/10">
                  <td className="py-3 pr-4">Turnover Risk</td>
                  <td className="py-3 px-4 text-center font-bold text-green-400">0%</td>
                  <td className="py-3 px-4 text-center text-red-400">40% quit in 18mo</td>
                </tr>
                <tr className="border-b border-white/10">
                  <td className="py-3 pr-4">Scalability</td>
                  <td className="py-3 px-4 text-center font-bold text-green-400">Instant</td>
                  <td className="py-3 px-4 text-center">Hire more people</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4">Setup Time</td>
                  <td className="py-3 px-4 text-center font-bold text-green-400">72 hours</td>
                  <td className="py-3 px-4 text-center">60-90 days</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-6 p-4 bg-gradient-to-r from-green-600 to-blue-600 rounded-lg text-center">
            <div className="font-bold text-2xl mb-2">Total Year 1 Savings: $87,500</div>
            <div className="text-sm opacity-90">Plus eliminate turnover risk, training costs, and management overhead</div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-8 text-center">
          <h3 className="text-3xl font-bold mb-4">Ready to Automate Your Bookkeeping?</h3>
          <p className="text-xl mb-6">
            This demo shows exactly what you'll get. Custom-built for your business in 72 hours.
          </p>
          
          <div className="flex flex-col md:flex-row gap-4 justify-center mb-6">
            <button className="bg-white text-blue-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-lg text-lg transition-all transform hover:scale-105">
              Schedule Implementation Call
            </button>
            <button className="bg-white/20 hover:bg-white/30 font-bold py-4 px-8 rounded-lg text-lg transition-all">
              Download Case Study
            </button>
          </div>

          <div className="flex justify-center items-center gap-8 text-sm">
            <div className="flex items-center gap-2">
              <CheckCircle size={16} className="text-green-400" />
              <span>72-hour setup</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle size={16} className="text-green-400" />
              <span>30-day money-back guarantee</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle size={16} className="text-green-400" />
              <span>Free training included</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
