import WaterObjectCard from './components/WaterObjectCard';
import { WaterObject } from './types/waterObject';

const sampleWaterObject: WaterObject = {
  id: '1',
  name: 'Бобровицька без назви',
  cadastralNumber: '7420684000:10:001:0004',
  location: 'с. Кобижча Бобровицької ОТГ',
  territorialCommunity: 'Чернігівська обл., Ніжинський район, Бобровицька ТГ',
  generalWaterUse: false,
  landCadastralNumber: '7420684000:10:001:0004',
  area: 3.4,
  tenants: [
    {
      id: '1',
      name: 'ДП Товариство шануваліників природи Козелецького району',
      code: '32859023',
      contractDate: '2056-10-03',
      rentalPayment: 3283.5,
      status: 'active'
    },
    {
      id: '2',
      name: 'ТОВ "Водні ресурси"',
      code: '45782156',
      contractDate: '2020-05-15',
      rentalPayment: 2150.0,
      status: 'archived'
    },
    {
      id: '3',
      name: 'КПКВП "Рибне господарство України"',
      code: '38451923',
      contractDate: '2024-01-20',
      rentalPayment: 4500.0,
      status: 'active'
    }
  ],
  aquacultureObjects: [
    {
      isscaapCode: 'FCP',
      nameUkr: 'Короп звичайний (Сазан)',
      nameLat: 'Cyprinus carpio'
    },
    {
      isscaapCode: 'CAT',
      nameUkr: 'Сом канальний',
      nameLat: 'Ictalurus punctatus'
    },
    {
      isscaapCode: 'TRO',
      nameUkr: 'Форель райдужна',
      nameLat: 'Oncorhynchus mykiss'
    },
    {
      isscaapCode: 'SCI',
      nameUkr: 'Щука звичайна',
      nameLat: 'Esox lucius'
    },
    {
      isscaapCode: 'PER',
      nameUkr: 'Окунь європейський',
      nameLat: 'Perca fluviatilis'
    },
    {
      isscaapCode: 'TEN',
      nameUkr: 'Тінь звичайний',
      nameLat: 'Tinca tinca'
    },
    {
      isscaapCode: 'CRU',
      nameUkr: 'Коропа срібний',
      nameLat: 'Hypophthalmichthys molitrix'
    },
    {
      isscaapCode: 'GRA',
      nameUkr: 'Білий амур',
      nameLat: 'Ctenopharyngodon idella'
    },
    {
      isscaapCode: 'PHO',
      nameUkr: 'Рослинноїдна риба',
      nameLat: 'Aristichthys nobilis'
    },
    {
      isscaapCode: 'RUD',
      nameUkr: 'Лящ звичайний',
      nameLat: 'Abramis brama'
    }
  ]
};

function App() {
  return <WaterObjectCard waterObject={sampleWaterObject} />;
}

export default App;
