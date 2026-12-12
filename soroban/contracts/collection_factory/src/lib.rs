#![no_std]
// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
pub mod collection;
pub mod error;
pub mod events;
pub mod factory;
pub mod storage;
pub mod ttl;
pub mod types;
pub mod version;

pub use crate::collection::NftCollection;
pub use crate::factory::CollectionFactory;

#[cfg(test)]
mod test;
