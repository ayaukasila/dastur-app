export const regions = [
  { id: 'almaty', name: 'Алматы', zone: 'south' },
  { id: 'shymkent', name: 'Шымкент', zone: 'south' },
  { id: 'zhambyl', name: 'Жамбыл', zone: 'south' },
  { id: 'kyzylorda', name: 'Кызылорда', zone: 'south' },
  { id: 'turkestan', name: 'Туркестан', zone: 'south' },
  { id: 'astana', name: 'Астана', zone: 'north' },
  { id: 'kostanay', name: 'Костанай', zone: 'north' },
  { id: 'akmola', name: 'Акмола', zone: 'north' },
  { id: 'nko', name: 'Северо-Казахстанская', zone: 'north' },
  { id: 'atyrau', name: 'Атырау', zone: 'west' },
  { id: 'aktobe', name: 'Актобе', zone: 'west' },
  { id: 'mangystau', name: 'Мангистау', zone: 'west' },
  { id: 'wko', name: 'Западно-Казахстанская', zone: 'west' },
  { id: 'oskemen', name: 'Өскемен (Усть-Каменогорск)', zone: 'east' },
  { id: 'semey', name: 'Семей', zone: 'east' },
  { id: 'pavlodar', name: 'Павлодар', zone: 'east' },
  { id: 'karaganda', name: 'Карагандинская', zone: 'east' },
];

export const zones = {
  south: {
    label: 'Юг',
    regions: ['almaty', 'shymkent', 'zhambyl', 'kyzylorda', 'turkestan'],
  },
  north: {
    label: 'Север',
    regions: ['astana', 'kostanay', 'akmola', 'nko'],
  },
  west: {
    label: 'Запад',
    regions: ['atyrau', 'aktobe', 'mangystau', 'wko'],
  },
  east: {
    label: 'Восток',
    regions: ['oskemen', 'semey', 'pavlodar', 'karaganda'],
  },
};
