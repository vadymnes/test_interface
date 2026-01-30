import {
  Droplets,
  MapPin,
  Users,
  Lock,
  Building2,
  FileText,
  Calendar,
  Coins,
  Waves,
  Fish,
  ChevronLeft,
  Clock
} from 'lucide-react';
import { useState } from 'react';
import { WaterObject, Tenant } from '../types/waterObject';

interface WaterObjectCardProps {
  waterObject: WaterObject;
}

const HEADING_COLOR = '#5B618A';

export default function WaterObjectCard({ waterObject }: WaterObjectCardProps) {
  const [activeTenantTab, setActiveTenantTab] = useState<'active' | 'archived'>('active');

  const activeTenants = waterObject.tenants.filter(t => t.status === 'active');
  const archivedTenants = waterObject.tenants.filter(t => t.status === 'archived');

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="grid grid-cols-1 lg:grid-cols-2 h-full">
        <div className="bg-white overflow-y-auto">
          <div className="px-6 py-8 max-w-3xl">
            <button className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-8 transition-colors">
              <ChevronLeft className="w-5 h-5" />
              <span className="text-sm font-medium">Назад до реєстру</span>
            </button>

            <div className="bg-white mb-8">
              <div className="flex items-start gap-4 pb-6 border-b border-gray-200">
                <div className="bg-gray-100 rounded-xl p-3 flex-shrink-0">
                  <Droplets className="w-8 h-8" style={{ color: HEADING_COLOR }} />
                </div>
                <div className="flex-1">
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{waterObject.name}</h1>
                  <p className="text-gray-500 text-sm font-mono">
                    Кадастровий номер: {waterObject.cadastralNumber}
                  </p>
                </div>
              </div>
            </div>

            <div className="mb-8">
              <h2
                className="text-lg font-semibold mb-6 flex items-center gap-2"
                style={{ color: HEADING_COLOR }}
              >
                <div className="w-1 h-6 rounded-full" style={{ backgroundColor: HEADING_COLOR }}></div>
                Загальна інформація
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InfoCard
                  icon={<MapPin className="w-5 h-5" />}
                  label="Місцерозташування"
                  value={waterObject.location}
                />

                <InfoCard
                  icon={<Users className="w-5 h-5" />}
                  label="Територіальна громада"
                  value={waterObject.territorialCommunity}
                />

                <InfoCard
                  icon={<Lock className="w-5 h-5" />}
                  label="Загальне водокористування"
                  value={
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                      waterObject.generalWaterUse
                        ? 'bg-green-100 text-green-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {waterObject.generalWaterUse ? 'Необмежено' : 'Обмежено'}
                    </span>
                  }
                />

                <InfoCard
                  icon={<FileText className="w-5 h-5" />}
                  label="Кадастровий номер земельних ділянок"
                  value={waterObject.landCadastralNumber}
                />

                <InfoCard
                  icon={<Waves className="w-5 h-5" />}
                  label="Площа водного об'єкту"
                  value={`${waterObject.area} га`}
                />

                <InfoCard
                  icon={<Building2 className="w-5 h-5" />}
                  label="Кількість орендарів"
                  value={waterObject.tenants.length}
                />
              </div>
            </div>

            {waterObject.tenants.length > 0 && (
              <div className="mb-8">
                <h2
                  className="text-lg font-semibold mb-4 flex items-center gap-2"
                  style={{ color: HEADING_COLOR }}
                >
                  <div className="w-1 h-6 rounded-full" style={{ backgroundColor: HEADING_COLOR }}></div>
                  Орендарі
                </h2>

                <div className="flex gap-2 mb-4">
                  <button
                    onClick={() => setActiveTenantTab('active')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      activeTenantTab === 'active'
                        ? 'text-white'
                        : 'text-gray-600 hover:text-gray-900 bg-gray-100 hover:bg-gray-200'
                    }`}
                    style={activeTenantTab === 'active' ? { backgroundColor: HEADING_COLOR } : {}}
                  >
                    Діючі ({activeTenants.length})
                  </button>
                  <button
                    onClick={() => setActiveTenantTab('archived')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      activeTenantTab === 'archived'
                        ? 'text-white'
                        : 'text-gray-600 hover:text-gray-900 bg-gray-100 hover:bg-gray-200'
                    }`}
                    style={activeTenantTab === 'archived' ? { backgroundColor: HEADING_COLOR } : {}}
                  >
                    Архівні ({archivedTenants.length})
                  </button>
                </div>

                <div className="space-y-4">
                  {(activeTenantTab === 'active' ? activeTenants : archivedTenants).map((tenant) => (
                    <TenantCard key={tenant.id} tenant={tenant} />
                  ))}
                </div>
              </div>
            )}

            {waterObject.aquacultureObjects.length > 0 && (
              <div>
                <h2
                  className="text-lg font-semibold mb-6 flex items-center gap-2"
                  style={{ color: HEADING_COLOR }}
                >
                  <div className="w-1 h-6 rounded-full" style={{ backgroundColor: HEADING_COLOR }}></div>
                  Об'єкти аквакультури ({waterObject.aquacultureObjects.length})
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {waterObject.aquacultureObjects.map((obj, index) => (
                    <div
                      key={index}
                      className="bg-gray-50 rounded-xl p-4 border border-gray-200 hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-start gap-3">
                        <div className="rounded-lg p-2 flex-shrink-0" style={{ backgroundColor: `${HEADING_COLOR}15` }}>
                          <Fish className="w-5 h-5" style={{ color: HEADING_COLOR }} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-medium mb-1" style={{ color: HEADING_COLOR }}>
                            {obj.isscaapCode}
                          </p>
                          <h3 className="font-semibold text-gray-900 mb-1 text-sm">
                            {obj.nameUkr}
                          </h3>
                          <p className="text-xs text-gray-500 italic">
                            {obj.nameLat}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="hidden lg:flex bg-gray-100 items-center justify-center overflow-hidden">
          <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500 font-medium">Карта буде тут</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface InfoCardProps {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
}

function InfoCard({ icon, label, value }: InfoCardProps) {
  return (
    <div className="bg-gray-50 rounded-xl p-4 border border-gray-200 hover:shadow-md transition-all hover:border-gray-300">
      <div className="flex items-start gap-3">
        <div className="text-gray-400 flex-shrink-0 mt-0.5">
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-gray-500 mb-1">{label}</p>
          <div className="text-gray-900 font-semibold break-words">
            {typeof value === 'string' ? value : value}
          </div>
        </div>
      </div>
    </div>
  );
}

interface TenantCardProps {
  tenant: Tenant;
}

function TenantCard({ tenant }: TenantCardProps) {
  return (
    <div className="bg-gray-50 rounded-xl p-5 border border-gray-200 hover:shadow-md transition-all">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start gap-3 flex-1">
          <div className="rounded-lg p-2 flex-shrink-0" style={{ backgroundColor: `${HEADING_COLOR}15` }}>
            <Building2 className="w-5 h-5" style={{ color: HEADING_COLOR }} />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 mb-1">
              {tenant.name}
            </h3>
            <p className="text-sm text-gray-500">Код: {tenant.code}</p>
          </div>
        </div>
        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium flex-shrink-0 ml-2 ${
          tenant.status === 'active'
            ? 'bg-green-100 text-green-800'
            : 'bg-gray-200 text-gray-700'
        }`}>
          {tenant.status === 'active' ? 'Діючий' : 'Архівний'}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200">
        <div className="flex items-start gap-2">
          <Calendar className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-xs text-gray-500 mb-0.5">Строк договору</p>
            <p className="text-sm font-medium text-gray-900">
              {new Date(tenant.contractDate).toLocaleDateString('uk-UA', {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
              })}
            </p>
          </div>
        </div>
        <div className="flex items-start gap-2">
          <Coins className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-xs text-gray-500 mb-0.5">Оренда</p>
            <p className="text-sm font-medium text-gray-900">
              {tenant.rentalPayment.toLocaleString('uk-UA')} ₴
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
