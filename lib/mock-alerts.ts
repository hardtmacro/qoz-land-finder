import { Alert } from './types'

export const mockAlerts: Alert[] = [
  {
    id: 'alert-001',
    propertyId: 'prop-009',
    propertyTitle: '4.5 Acre Medical/Office Pad',
    type: 'new_listing',
    message: 'New QOZ-eligible listing found on CREXI matching your saved search "Office Land < $2M"',
    timestamp: '2026-02-05T06:30:00Z',
    read: false,
  },
  {
    id: 'alert-002',
    propertyId: 'prop-004',
    propertyTitle: '22 Acre Greenfield Development Site',
    type: 'price_change',
    message: 'Price reduced from $8,200,000 to $7,500,000 — 22 Acre Greenfield Development Site',
    timestamp: '2026-02-04T14:15:00Z',
    read: false,
  },
  {
    id: 'alert-003',
    propertyId: 'prop-006',
    propertyTitle: '15.8 Acre Office/Tech Campus Parcel',
    type: 'status_change',
    message: 'Status changed to "Pending" — 15.8 Acre Office/Tech Campus Parcel on Mansell Rd',
    timestamp: '2026-02-03T09:45:00Z',
    read: true,
  },
  {
    id: 'alert-004',
    propertyId: 'prop-007',
    propertyTitle: '6.9 Acre Multifamily Development Land',
    type: 'new_listing',
    message: 'New QOZ-eligible listing found on CREXI — 6.9 Acre Multifamily Development Land on Webb Bridge Rd',
    timestamp: '2026-02-02T11:00:00Z',
    read: true,
  },
]
