import React, { useState } from 'react';
import { Search, ChevronDown, ChevronRight, Download, Info } from 'lucide-react';
import Sidebar from './Sidebar';
import Header from './Header';
import MasterTaxonomyV2 from './MasterTaxonomyV2';
import MasterTaxonomyV3 from './MasterTaxonomyV3';

const MasterTaxonomy = ({ navigateToPage, currentPage, isCollapsed, toggleCollapse }) => {
  // Determine which view to show based on currentPage
  const getActiveView = () => {
    if (currentPage === 'master-taxonomy-v2') return 'v2';
    if (currentPage === 'master-taxonomy-v3') return 'v3';
    return 'v1';
  };

  const [activeView, setActiveView] = useState(getActiveView());

  // Update activeView when currentPage changes
  React.useEffect(() => {
    setActiveView(getActiveView());
  }, [currentPage]);
  const [expandedCategories, setExpandedCategories] = useState({
    'computers-electronics': true,
    'appliances': true,
    'computers': true,
    'ipad-tablets': true,
    'smart-home': true,
    'video-games': true,
    'portable-audio': true,
    'car-electronics': true,
    'phones': true,
    'cameras-camcorders': true,
    'tech-savings': true,
    'wearable-technology': true,
    'drones': true,
    'tech-clearance': true,
    'major-kitchen-appliances': true,
    'vacuums-floor-care': true,
    'laundry-garment': true,
    'small-appliances': true,
    'microwaves': true,
    'heating-cooling-air-quality': true,
    'kitchen': true,
  });

  const [filters, setFilters] = useState({
    department: '',
    class: '',
    subClass: '',
    dcsCode: '',
    categoryId: '',
  });

  const [searchQuery, setSearchQuery] = useState('');

  const toggleCategory = (categoryId) => {
    setExpandedCategories(prev => ({
      ...prev,
      [categoryId]: !prev[categoryId]
    }));
  };

  const handleExport = () => {
    console.log('Exporting data...');
  };

  const handleUpdate = (categoryId) => {
    console.log('Updating category:', categoryId);
  };

  // Hierarchical data structure: Department → Class → Sub Class
  const categories = [
    {
      id: 'computers-electronics',
      name: 'Computers & Electronics',
      isCategory: true,
      children: [
        {
          id: 'computers',
          name: 'Computers',
          isCategory: true,
          department: 'Computers & Electronics',
          class: 'Computers',
          children: [
            { name: 'Laptops', categoryId: '15.fp.computers.laptops', department: 'Computers & Electronics', class: 'Computers', subClass: 'Laptops' },
            { name: 'Desktops', categoryId: '15.fp.computers.desktops', department: 'Computers & Electronics', class: 'Computers', subClass: 'Desktops' },
            { name: 'Desktop Systems', categoryId: '15.fp.computers.desktop_systems', department: 'Computers & Electronics', class: 'Computers', subClass: 'Desktop Systems' },
            { name: 'Printers & Supplies', categoryId: '15.fp.computers.printers', department: 'Computers & Electronics', class: 'Computers', subClass: 'Printers & Supplies' },
            { name: 'Monitors', categoryId: '15.fp.computers.monitors', department: 'Computers & Electronics', class: 'Computers', subClass: 'Monitors' },
            { name: 'Bags & Cases', categoryId: '15.fp.computers.bags', department: 'Computers & Electronics', class: 'Computers', subClass: 'Bags & Cases' },
            { name: 'Computer Accessories', categoryId: '15.fp.computers.accessories', department: 'Computers & Electronics', class: 'Computers', subClass: 'Computer Accessories' },
            { name: 'Computer Components', categoryId: '15.fp.computers.components', department: 'Computers & Electronics', class: 'Computers', subClass: 'Computer Components' },
          ]
        },
        {
          id: 'ipad-tablets',
          name: 'iPad & Tablets',
          isCategory: true,
          department: 'Computers & Electronics',
          class: 'iPad & Tablets',
          children: [
            { name: 'iPad', categoryId: '15.fp.tablets.ipad', department: 'Computers & Electronics', class: 'iPad & Tablets', subClass: 'iPad' },
            { name: 'Tablets', categoryId: '15.fp.tablets.tablets', department: 'Computers & Electronics', class: 'iPad & Tablets', subClass: 'Tablets' },
            { name: 'Children\'s Tablets', categoryId: '15.fp.tablets.childrens', department: 'Computers & Electronics', class: 'iPad & Tablets', subClass: 'Children\'s Tablets' },
            { name: 'iPad & Tablet Accessories', categoryId: '15.fp.tablets.accessories', department: 'Computers & Electronics', class: 'iPad & Tablets', subClass: 'iPad & Tablet Accessories' },
            { name: '2-in-1', categoryId: '15.fp.tablets.2in1', department: 'Computers & Electronics', class: 'iPad & Tablets', subClass: '2-in-1' },
          ]
        },
        {
          id: 'smart-home',
          name: 'Smart Home',
          isCategory: true,
          department: 'Computers & Electronics',
          class: 'Smart Home',
          children: [
            { name: 'Home Security Systems', categoryId: '15.fp.smart_home.security', department: 'Computers & Electronics', class: 'Smart Home', subClass: 'Home Security Systems' },
            { name: 'IP Cameras', categoryId: '15.fp.smart_home.ip_cameras', department: 'Computers & Electronics', class: 'Smart Home', subClass: 'IP Cameras' },
            { name: 'Smart Speakers', categoryId: '15.fp.smart_home.speakers', department: 'Computers & Electronics', class: 'Smart Home', subClass: 'Smart Speakers' },
            { name: 'Outlet & Light Control', categoryId: '15.fp.smart_home.light_control', department: 'Computers & Electronics', class: 'Smart Home', subClass: 'Outlet & Light Control' },
            { name: 'Climate Control', categoryId: '15.fp.smart_home.climate', department: 'Computers & Electronics', class: 'Smart Home', subClass: 'Climate Control' },
            { name: 'Smart Locks', categoryId: '15.fp.smart_home.locks', department: 'Computers & Electronics', class: 'Smart Home', subClass: 'Smart Locks' },
            { name: 'Safes', categoryId: '15.fp.smart_home.safes', department: 'Computers & Electronics', class: 'Smart Home', subClass: 'Safes' },
            { name: 'Video Doorbells', categoryId: '15.fp.smart_home.doorbells', department: 'Computers & Electronics', class: 'Smart Home', subClass: 'Video Doorbells' },
          ]
        },
        {
          id: 'video-games',
          name: 'Video Games',
          isCategory: true,
          department: 'Computers & Electronics',
          class: 'Video Games',
          children: [
            { name: 'PS5', categoryId: '15.fp.games.ps5', department: 'Computers & Electronics', class: 'Video Games', subClass: 'PS5' },
            { name: 'Xbox Series X', categoryId: '15.fp.games.xbox_series_x', department: 'Computers & Electronics', class: 'Video Games', subClass: 'Xbox Series X' },
            { name: 'Xbox Series S', categoryId: '15.fp.games.xbox_series_s', department: 'Computers & Electronics', class: 'Video Games', subClass: 'Xbox Series S' },
            { name: 'Switch 2', categoryId: '15.fp.games.switch2', department: 'Computers & Electronics', class: 'Video Games', subClass: 'Switch 2' },
            { name: 'Switch', categoryId: '15.fp.games.switch', department: 'Computers & Electronics', class: 'Video Games', subClass: 'Switch' },
            { name: 'PS4', categoryId: '15.fp.games.ps4', department: 'Computers & Electronics', class: 'Video Games', subClass: 'PS4' },
            { name: 'Xbox One', categoryId: '15.fp.games.xbox_one', department: 'Computers & Electronics', class: 'Video Games', subClass: 'Xbox One' },
            { name: 'PC Gaming', categoryId: '15.fp.games.pc', department: 'Computers & Electronics', class: 'Video Games', subClass: 'PC Gaming' },
            { name: 'Retro Gaming Consoles', categoryId: '15.fp.games.retro', department: 'Computers & Electronics', class: 'Video Games', subClass: 'Retro Gaming Consoles' },
            { name: 'Virtual Reality', categoryId: '15.fp.games.vr', department: 'Computers & Electronics', class: 'Video Games', subClass: 'Virtual Reality' },
            { name: 'New Releases', categoryId: '15.fp.games.new_releases', department: 'Computers & Electronics', class: 'Video Games', subClass: 'New Releases' },
          ]
        },
        {
          id: 'portable-audio',
          name: 'Portable Audio',
          isCategory: true,
          department: 'Computers & Electronics',
          class: 'Portable Audio',
          children: [
            { name: 'Headphones', categoryId: '15.fp.audio.headphones', department: 'Computers & Electronics', class: 'Portable Audio', subClass: 'Headphones' },
            { name: 'Speakers & Docks', categoryId: '15.fp.audio.speakers', department: 'Computers & Electronics', class: 'Portable Audio', subClass: 'Speakers & Docks' },
            { name: 'Smart Speakers', categoryId: '15.fp.audio.smart_speakers', department: 'Computers & Electronics', class: 'Portable Audio', subClass: 'Smart Speakers' },
            { name: 'Audio Accessories', categoryId: '15.fp.audio.accessories', department: 'Computers & Electronics', class: 'Portable Audio', subClass: 'Audio Accessories' },
          ]
        },
        {
          id: 'car-electronics',
          name: 'Car Electronics',
          isCategory: true,
          department: 'Computers & Electronics',
          class: 'Car Electronics',
          children: [
            { name: 'GPS & Navigation', categoryId: '15.fp.car.gps', department: 'Computers & Electronics', class: 'Car Electronics', subClass: 'GPS & Navigation' },
            { name: 'Car Audio', categoryId: '15.fp.car.audio', department: 'Computers & Electronics', class: 'Car Electronics', subClass: 'Car Audio' },
            { name: 'Car Security', categoryId: '15.fp.car.security', department: 'Computers & Electronics', class: 'Car Electronics', subClass: 'Car Security' },
            { name: 'Car Accessories', categoryId: '15.fp.car.accessories', department: 'Computers & Electronics', class: 'Car Electronics', subClass: 'Car Accessories' },
          ]
        },
        {
          id: 'phones',
          name: 'Phones',
          isCategory: true,
          department: 'Computers & Electronics',
          class: 'Phones',
          children: [
            { name: 'Unlocked', categoryId: '15.fp.phones.unlocked', department: 'Computers & Electronics', class: 'Phones', subClass: 'Unlocked' },
            { name: 'Phone Accessories', categoryId: '15.fp.phones.accessories', department: 'Computers & Electronics', class: 'Phones', subClass: 'Phone Accessories' },
          ]
        },
        {
          id: 'cameras-camcorders',
          name: 'Cameras & Camcorders',
          isCategory: true,
          department: 'Computers & Electronics',
          class: 'Cameras & Camcorders',
          children: [
            { name: 'Cameras', categoryId: '15.fp.cameras.cameras', department: 'Computers & Electronics', class: 'Cameras & Camcorders', subClass: 'Cameras' },
            { name: 'Action Cams', categoryId: '15.fp.cameras.action_cams', department: 'Computers & Electronics', class: 'Cameras & Camcorders', subClass: 'Action Cams' },
            { name: 'Camcorders', categoryId: '15.fp.cameras.camcorders', department: 'Computers & Electronics', class: 'Cameras & Camcorders', subClass: 'Camcorders' },
            { name: 'Camera Accessories', categoryId: '15.fp.cameras.accessories', department: 'Computers & Electronics', class: 'Cameras & Camcorders', subClass: 'Camera Accessories' },
          ]
        },
        {
          id: 'tech-savings',
          name: 'Tech Savings',
          isCategory: true,
          department: 'Computers & Electronics',
          class: 'Tech Savings',
          children: [
            { name: 'Tech Bundles', categoryId: '15.fp.savings.bundles', department: 'Computers & Electronics', class: 'Tech Savings', subClass: 'Tech Bundles' },
          ]
        },
        {
          id: 'wearable-technology',
          name: 'Wearable Technology',
          isCategory: true,
          department: 'Computers & Electronics',
          class: 'Wearable Technology',
          children: [
            { name: 'Smart Watches', categoryId: '15.fp.wearables.watches', department: 'Computers & Electronics', class: 'Wearable Technology', subClass: 'Smart Watches' },
            { name: 'Action Cams', categoryId: '15.fp.wearables.action_cams', department: 'Computers & Electronics', class: 'Wearable Technology', subClass: 'Action Cams' },
            { name: 'Smart Watch Accessories', categoryId: '15.fp.wearables.watch_accessories', department: 'Computers & Electronics', class: 'Wearable Technology', subClass: 'Smart Watch Accessories' },
            { name: 'Headphones', categoryId: '15.fp.wearables.headphones', department: 'Computers & Electronics', class: 'Wearable Technology', subClass: 'Headphones' },
          ]
        },
        {
          id: 'drones',
          name: 'Drones',
          isCategory: true,
          department: 'Computers & Electronics',
          class: 'Drones',
          children: []
        },
        {
          id: 'tech-clearance',
          name: 'Tech Clearance',
          isCategory: true,
          department: 'Computers & Electronics',
          class: 'Tech Clearance',
          children: []
        },
      ]
    },
    {
      id: 'appliances',
      name: 'Appliances',
      isCategory: true,
      children: [
        {
          id: 'major-kitchen-appliances',
          name: 'Major Kitchen Appliances',
          isCategory: true,
          department: 'Appliances',
          class: 'Major Kitchen Appliances',
          children: [
            { name: 'Refrigerators', categoryId: '15.fp.appliances.refrigerators', department: 'Appliances', class: 'Major Kitchen Appliances', subClass: 'Refrigerators' },
            { name: 'Ranges', categoryId: '15.fp.appliances.ranges', department: 'Appliances', class: 'Major Kitchen Appliances', subClass: 'Ranges' },
            { name: 'Cooktops & Ovens', categoryId: '15.fp.appliances.cooktops', department: 'Appliances', class: 'Major Kitchen Appliances', subClass: 'Cooktops & Ovens' },
            { name: 'Dishwashers', categoryId: '15.fp.appliances.dishwashers', department: 'Appliances', class: 'Major Kitchen Appliances', subClass: 'Dishwashers' },
            { name: 'Freezers', categoryId: '15.fp.appliances.freezers', department: 'Appliances', class: 'Major Kitchen Appliances', subClass: 'Freezers' },
            { name: 'Ice Makers', categoryId: '15.fp.appliances.ice_makers', department: 'Appliances', class: 'Major Kitchen Appliances', subClass: 'Ice Makers' },
          ]
        },
        {
          id: 'vacuums-floor-care',
          name: 'Vacuums & Floor Care',
          isCategory: true,
          department: 'Appliances',
          class: 'Vacuums & Floor Care',
          children: [
            { name: 'Vacuums', categoryId: '15.fp.appliances.vacuums', department: 'Appliances', class: 'Vacuums & Floor Care', subClass: 'Vacuums' },
            { name: 'Steam Cleaners', categoryId: '15.fp.appliances.steam_cleaners', department: 'Appliances', class: 'Vacuums & Floor Care', subClass: 'Steam Cleaners' },
            { name: 'Robotic Vacuums', categoryId: '15.fp.appliances.robotic_vacuums', department: 'Appliances', class: 'Vacuums & Floor Care', subClass: 'Robotic Vacuums' },
            { name: 'Floor Care Accessories', categoryId: '15.fp.appliances.floor_accessories', department: 'Appliances', class: 'Vacuums & Floor Care', subClass: 'Floor Care Accessories' },
            { name: 'Traditional Mops and Brooms', categoryId: '15.fp.appliances.mops', department: 'Appliances', class: 'Vacuums & Floor Care', subClass: 'Traditional Mops and Brooms' },
          ]
        },
        {
          id: 'laundry-garment',
          name: 'Laundry & Garment',
          isCategory: true,
          department: 'Appliances',
          class: 'Laundry & Garment',
          children: [
            { name: 'Washers', categoryId: '15.fp.appliances.washers', department: 'Appliances', class: 'Laundry & Garment', subClass: 'Washers' },
            { name: 'Electric Dryers', categoryId: '15.fp.appliances.electric_dryers', department: 'Appliances', class: 'Laundry & Garment', subClass: 'Electric Dryers' },
            { name: 'Gas Dryers', categoryId: '15.fp.appliances.gas_dryers', department: 'Appliances', class: 'Laundry & Garment', subClass: 'Gas Dryers' },
            { name: 'Washer & Electric Dryers', categoryId: '15.fp.appliances.washer_electric', department: 'Appliances', class: 'Laundry & Garment', subClass: 'Washer & Electric Dryers' },
            { name: 'Washer & Gas Dryers', categoryId: '15.fp.appliances.washer_gas', department: 'Appliances', class: 'Laundry & Garment', subClass: 'Washer & Gas Dryers' },
            { name: 'Laundry Accessories', categoryId: '15.fp.appliances.laundry_accessories', department: 'Appliances', class: 'Laundry & Garment', subClass: 'Laundry Accessories' },
            { name: 'Sewing Machines', categoryId: '15.fp.appliances.sewing', department: 'Appliances', class: 'Laundry & Garment', subClass: 'Sewing Machines' },
            { name: 'Irons & Steamers', categoryId: '15.fp.appliances.irons', department: 'Appliances', class: 'Laundry & Garment', subClass: 'Irons & Steamers' },
            { name: 'Laundry Room Storage', categoryId: '15.fp.appliances.laundry_storage', department: 'Appliances', class: 'Laundry & Garment', subClass: 'Laundry Room Storage' },
          ]
        },
        {
          id: 'small-appliances',
          name: 'Small Appliances',
          isCategory: true,
          department: 'Appliances',
          class: 'Small Appliances',
          children: [
            { name: 'Coffee, Tea & Espresso', categoryId: '15.fp.appliances.coffee', department: 'Appliances', class: 'Small Appliances', subClass: 'Coffee, Tea & Espresso' },
            { name: 'Beer & Wine', categoryId: '15.fp.appliances.beer_wine', department: 'Appliances', class: 'Small Appliances', subClass: 'Beer & Wine' },
            { name: 'Juicers', categoryId: '15.fp.appliances.juicers', department: 'Appliances', class: 'Small Appliances', subClass: 'Juicers' },
            { name: 'Toasters & Bread Makers', categoryId: '15.fp.appliances.toasters', department: 'Appliances', class: 'Small Appliances', subClass: 'Toasters & Bread Makers' },
            { name: 'Blenders & Mixers', categoryId: '15.fp.appliances.blenders', department: 'Appliances', class: 'Small Appliances', subClass: 'Blenders & Mixers' },
            { name: 'Food Processors', categoryId: '15.fp.appliances.food_processors', department: 'Appliances', class: 'Small Appliances', subClass: 'Food Processors' },
            { name: 'Waffle Irons & Griddlers', categoryId: '15.fp.appliances.waffle_irons', department: 'Appliances', class: 'Small Appliances', subClass: 'Waffle Irons & Griddlers' },
            { name: 'Fryers & Cookers', categoryId: '15.fp.appliances.fryers', department: 'Appliances', class: 'Small Appliances', subClass: 'Fryers & Cookers' },
            { name: 'Specialty Appliances', categoryId: '15.fp.appliances.specialty', department: 'Appliances', class: 'Small Appliances', subClass: 'Specialty Appliances' },
            { name: 'Ice Cream & Popcorn Makers', categoryId: '15.fp.appliances.ice_cream', department: 'Appliances', class: 'Small Appliances', subClass: 'Ice Cream & Popcorn Makers' },
          ]
        },
        {
          id: 'microwaves',
          name: 'Microwaves',
          isCategory: true,
          department: 'Appliances',
          class: 'Microwaves',
          children: [
            { name: 'Over the Counter', categoryId: '15.fp.appliances.microwave_otc', department: 'Appliances', class: 'Microwaves', subClass: 'Over the Counter' },
            { name: 'Over the Range', categoryId: '15.fp.appliances.microwave_otr', department: 'Appliances', class: 'Microwaves', subClass: 'Over the Range' },
            { name: 'Countertop', categoryId: '15.fp.appliances.microwave_countertop', department: 'Appliances', class: 'Microwaves', subClass: 'Countertop' },
          ]
        },
        {
          id: 'heating-cooling-air-quality',
          name: 'Heating, Cooling & Air Quality',
          isCategory: true,
          department: 'Appliances',
          class: 'Heating, Cooling & Air Quality',
          children: [
            { name: 'Air Conditioners', categoryId: '15.fp.appliances.ac', department: 'Appliances', class: 'Heating, Cooling & Air Quality', subClass: 'Air Conditioners' },
            { name: 'Air Purifiers', categoryId: '15.fp.appliances.air_purifiers', department: 'Appliances', class: 'Heating, Cooling & Air Quality', subClass: 'Air Purifiers' },
            { name: 'Ceiling Fans', categoryId: '15.fp.appliances.ceiling_fans', department: 'Appliances', class: 'Heating, Cooling & Air Quality', subClass: 'Ceiling Fans' },
            { name: 'Dehumidifiers', categoryId: '15.fp.appliances.dehumidifiers', department: 'Appliances', class: 'Heating, Cooling & Air Quality', subClass: 'Dehumidifiers' },
            { name: 'Fans', categoryId: '15.fp.appliances.fans', department: 'Appliances', class: 'Heating, Cooling & Air Quality', subClass: 'Fans' },
            { name: 'Heaters', categoryId: '15.fp.appliances.heaters', department: 'Appliances', class: 'Heating, Cooling & Air Quality', subClass: 'Heaters' },
            { name: 'Humidifiers', categoryId: '15.fp.appliances.humidifiers', department: 'Appliances', class: 'Heating, Cooling & Air Quality', subClass: 'Humidifiers' },
          ]
        },
        {
          id: 'kitchen',
          name: 'Kitchen',
          isCategory: true,
          department: 'Appliances',
          class: 'Kitchen',
          children: [
            { name: 'Bakeware', categoryId: '15.fp.appliances.bakeware', department: 'Appliances', class: 'Kitchen', subClass: 'Bakeware' },
            { name: 'Cookware & Cutlery', categoryId: '15.fp.appliances.cookware', department: 'Appliances', class: 'Kitchen', subClass: 'Cookware & Cutlery' },
            { name: 'Tools & Gadgets', categoryId: '15.fp.appliances.tools', department: 'Appliances', class: 'Kitchen', subClass: 'Tools & Gadgets' },
            { name: 'Kitchen Carts & Islands', categoryId: '15.fp.appliances.carts', department: 'Appliances', class: 'Kitchen', subClass: 'Kitchen Carts & Islands' },
            { name: 'Food & Gifts', categoryId: '15.fp.appliances.food_gifts', department: 'Appliances', class: 'Kitchen', subClass: 'Food & Gifts' },
            { name: 'Major Kitchen Appliances', categoryId: '15.fp.appliances.major_kitchen', department: 'Appliances', class: 'Kitchen', subClass: 'Major Kitchen Appliances' },
          ]
        },
      ]
    },
  ];

  const renderRow = (item, level = 0) => {
    const itemId = item.id || item.name.toLowerCase().replace(/\s+/g, '-');
    const isExpanded = expandedCategories[itemId] !== false;
    const isCategory = item.isCategory || item.children;

    if (isCategory) {
      return (
        <React.Fragment key={itemId}>
          <tr className="bg-gray-50 hover:bg-gray-100 transition-colors">
            <td className="px-6 py-3" style={{ paddingLeft: `${20 + level * 24}px` }}>
              <button
                onClick={() => toggleCategory(itemId)}
                className="flex items-center space-x-2 hover:text-blue-600 transition-colors"
              >
                {isExpanded ? (
                  <ChevronDown className="w-4 h-4 text-gray-600" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-gray-600" />
                )}
                <span className="font-semibold text-gray-800">{item.name}</span>
              </button>
            </td>
            <td className="px-6 py-3 text-gray-600"></td>
            <td className="px-6 py-3 text-gray-600"></td>
            <td className="px-6 py-3 text-gray-600"></td>
            <td className="px-6 py-3 text-gray-600"></td>
            <td className="px-6 py-3 text-gray-600"></td>
          </tr>
          {isExpanded && item.children && item.children.map((child) => renderRow(child, level + 1))}
        </React.Fragment>
      );
    }

    // Regular department/item row
    return (
      <tr key={item.categoryId || item.name} className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
        <td className="px-6 py-3 text-gray-700" style={{ paddingLeft: `${20 + level * 24}px` }}>
          {item.name}
        </td>
        <td className="px-6 py-3 text-gray-600">{item.department || '-'}</td>
        <td className="px-6 py-3 text-gray-600">{item.class || '-'}</td>
        <td className="px-6 py-3 text-gray-600">{item.subClass || '-'}</td>
        <td className="px-6 py-3 text-gray-700 font-mono text-sm">{item.categoryId || '-'}</td>
        <td className="px-6 py-3">
          <button
            onClick={() => handleUpdate(item.categoryId)}
            className="text-blue-600 hover:text-blue-800 font-medium text-sm transition-colors"
          >
            View
          </button>
        </td>
      </tr>
    );
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar 
        navigateToPage={navigateToPage} 
        currentPage={currentPage} 
        isCollapsed={isCollapsed}
        toggleCollapse={toggleCollapse}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto bg-gray-50">
          <div className="max-w-7xl mx-auto p-6">
            {/* Page Title and Tabs */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <h2 className="text-2xl font-semibold text-gray-800">Master Taxonomy</h2>
                  <button className="text-gray-400 hover:text-gray-600">
                    <Info className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              {/* Version Tabs */}
              <div className="flex space-x-2 border-b border-gray-200">
                <button
                  onClick={() => {
                    setActiveView('v1');
                    navigateToPage('master-taxonomy');
                  }}
                  className={`px-4 py-2 text-sm font-medium transition-colors ${
                    activeView === 'v1'
                      ? 'text-blue-600 border-b-2 border-blue-600'
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                >
                  Version 1
                </button>
                <button
                  onClick={() => {
                    setActiveView('v2');
                    navigateToPage('master-taxonomy-v2');
                  }}
                  className={`px-4 py-2 text-sm font-medium transition-colors ${
                    activeView === 'v2'
                      ? 'text-blue-600 border-b-2 border-blue-600'
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                >
                  Version 2
                </button>
                <button
                  onClick={() => {
                    setActiveView('v3');
                    navigateToPage('master-taxonomy-v3');
                  }}
                  className={`px-4 py-2 text-sm font-medium transition-colors ${
                    activeView === 'v3'
                      ? 'text-blue-600 border-b-2 border-blue-600'
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                >
                  Version 3
                </button>
              </div>
            </div>

            {/* Render appropriate view based on activeView */}
            {activeView === 'v2' && (
              <MasterTaxonomyV2 
                navigateToPage={navigateToPage} 
                currentPage={currentPage} 
                isCollapsed={isCollapsed}
                toggleCollapse={toggleCollapse}
                isSubPage={true}
              />
            )}
            {activeView === 'v3' && (
              <MasterTaxonomyV3 
                navigateToPage={navigateToPage} 
                currentPage={currentPage} 
                isCollapsed={isCollapsed}
                toggleCollapse={toggleCollapse}
                isSubPage={true}
              />
            )}
            {activeView === 'v1' && (
              <>

            {/* Search and Export Bar */}
            <div className="bg-white rounded-lg border border-gray-200 p-4 mb-4">
              <div className="flex items-center space-x-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search for a Category ID"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <button
                  onClick={handleExport}
                  className="flex items-center space-x-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span className="text-sm font-medium">Export</span>
                </button>
              </div>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-lg border border-gray-200 p-4 mb-4">
              <div className="grid grid-cols-5 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Department</label>
                  <select
                    value={filters.department}
                    onChange={(e) => setFilters({ ...filters, department: e.target.value })}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">All</option>
                    <option value="computers">Computers</option>
                    <option value="phones">Phones</option>
                    <option value="security">Security</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Class</label>
                  <select
                    value={filters.class}
                    onChange={(e) => setFilters({ ...filters, class: e.target.value })}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">All</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Sub Class</label>
                  <select
                    value={filters.subClass}
                    onChange={(e) => setFilters({ ...filters, subClass: e.target.value })}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">All</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">DCS Code</label>
                  <select
                    value={filters.dcsCode}
                    onChange={(e) => setFilters({ ...filters, dcsCode: e.target.value })}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">All</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Category ID</label>
                  <select
                    value={filters.categoryId}
                    onChange={(e) => setFilters({ ...filters, categoryId: e.target.value })}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">All</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Records Count */}
            <div className="mb-2">
              <p className="text-sm text-gray-600">Displaying 120 records</p>
            </div>

            {/* Data Table */}
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Super Categories
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Department
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Class
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Sub Class
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Category ID
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {categories.map((category) => renderRow(category))}
                  </tbody>
                </table>
              </div>
            </div>
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default MasterTaxonomy;

